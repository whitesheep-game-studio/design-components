import type { KitEntry, KitGroup, Platform } from './types';

const modules = import.meta.glob<{ default: KitGroup }>('./*/*.group.ts', { eager: true });

export const groups: KitGroup[] = Object.values(modules)
  .map(module => module.default)
  .sort((a, b) => a.order - b.order);

export const entries: KitEntry[] = groups.flatMap(group => group.items.map(item => ({ ...item, platform: group.platform, group: group.group })));

export function groupsFor(platform: Platform): KitGroup[] {
  return groups.filter(group => group.platform === platform);
}
export function entriesFor(platform: Platform): KitEntry[] {
  return entries.filter(entry => entry.platform === platform);
}
export function findEntry(platform: Platform, id: string): KitEntry | undefined {
  return entries.find(entry => entry.platform === platform && entry.id === id);
}
