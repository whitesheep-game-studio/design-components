"""Export the godot-shared WSDS widget gallery to public/godot-gallery/ as a no-thread web build.

Usage: GODOT_BIN=/path/to/godot GODOT_SHARED=../godot-shared python3 scripts/build-godot-gallery.py
Needs Godot 4.7.2 with web export templates. Mirrors godot-shared/tools/run_gallery.py,
adds a web entry that opens ?group=basic|frame|input|structure|data|plus|game|work|learn|comms|dash|life|battle|biz|ai|place|billing, and keeps the
CSV and the two Regular fonts as raw files because gallery.gd reads them directly.
"""
import os
from pathlib import Path
import shutil
import subprocess
import tempfile

ROOT = Path(__file__).resolve().parents[1]
SHARED = Path(os.getenv("GODOT_SHARED", ROOT.parent / "godot-shared")).resolve()
ENGINE = os.getenv("GODOT_BIN", "godot")
OUT = ROOT / "public" / "godot-gallery"
KEEP = '[remap]\n\nimporter="keep"\n'
ENTRY = '''class_name WsGalleryWeb
extends "res://tools/gallery.gd"
## Web entry: opens the group named by ?group= in the page address.


func _init() -> void:
	super()
	if OS.has_feature("web"):
		var wanted = JavaScriptBridge.eval("new URLSearchParams(location.search).get('group') || ''")
		for i in GROUPS.size():
			if GROUPS[i][0] == str(wanted):
				group = i
				_rebuild()
'''
PROJECT = '''config_version=5
[application]
config/name="WSDS Gallery"
run/main_loop_type="WsGalleryWeb"
run/main_scene="res://tools/empty.tscn"
[display]
window/size/viewport_width=1100
window/size/viewport_height=900
[rendering]
renderer/rendering_method="gl_compatibility"
'''
PRESET = '''[preset.0]
name="Web"
platform="Web"
runnable=true
export_filter="all_resources"
include_filter="support/strings.csv,fonts/*/*-Regular.otf"
exclude_filter=""
export_path="out/index.html"
[preset.0.options]
variant/extensions_support=false
variant/thread_support=false
vram_texture_compression/for_desktop=true
vram_texture_compression/for_mobile=false
html/canvas_resize_policy=2
html/focus_canvas_on_start=true
progressive_web_app/enabled=false
'''
MISSING = "const missingMsg = 'Error\\nThe following features required to run Godot projects on the Web are missing:\\n';"
# The engine only says this in English, and without a way on.
MISSING_KO = ("const missingMsg = '이 브라우저에서는 위젯 갤러리를 그릴 수 없어요.\\n"
              "WebGL2가 필요해요. 브라우저 설정에서 하드웨어 가속을 켜거나 다른 브라우저로 열어 주세요.\\n"
              "This browser cannot draw the gallery. Turn on hardware acceleration or use another browser.\\n\\n';")


def explain_missing(page):
    """Replace the engine's notice for browsers without WebGL2."""
    html = page.read_text(encoding="utf-8")
    if html.count(MISSING) != 1:
        raise SystemExit("The export template changed: the notice for missing features was not found.")
    page.write_text(html.replace(MISSING, MISSING_KO), encoding="utf-8")


def main():
    with tempfile.TemporaryDirectory() as tmp:
        folder = Path(tmp)
        (folder / "project.godot").write_text(PROJECT, encoding="utf-8")
        (folder / "export_presets.cfg").write_text(PRESET, encoding="utf-8")
        shutil.copytree(SHARED / "support", folder / "support")
        (folder / "support" / "strings.csv.import").write_text(KEEP, encoding="utf-8")
        for family, name in (("pretendard", "Pretendard"), ("pretendard_jp", "PretendardJP")):
            target = folder / "fonts" / family
            target.mkdir(parents=True)
            shutil.copyfile(SHARED / "fonts" / family / f"{name}-Regular.otf", target / f"{name}-Regular.otf")
            (target / f"{name}-Regular.otf.import").write_text(KEEP, encoding="utf-8")
        (folder / "tools").mkdir()
        shutil.copyfile(SHARED / "tools" / "gallery.gd", folder / "tools" / "gallery.gd")
        (folder / "tools" / "gallery_web.gd").write_text(ENTRY, encoding="utf-8")
        # Exported games need a main scene; the gallery itself is the main loop.
        (folder / "tools" / "empty.tscn").write_text('[gd_scene format=3]\n\n[node name="Empty" type="Node"]\n', encoding="utf-8")
        (folder / "out").mkdir()
        subprocess.run([ENGINE, "--headless", "--path", tmp, "--import"], check=True, timeout=600)
        subprocess.run([ENGINE, "--headless", "--path", tmp, "--export-release", "Web", "out/index.html"], check=True, timeout=600)
        shutil.rmtree(OUT, ignore_errors=True)
        shutil.copytree(folder / "out", OUT)
        explain_missing(OUT / "index.html")
        for family in ("pretendard", "pretendard_jp"):
            shutil.copyfile(SHARED / "fonts" / family / "LICENSE.txt", OUT / f"LICENSE-{family}.txt")
    commit = subprocess.run(["git", "-C", str(SHARED), "rev-parse", "--short", "HEAD"], capture_output=True, text=True).stdout.strip()
    print(f"godot-shared {commit} -> {OUT}")


if __name__ == "__main__":
    main()
