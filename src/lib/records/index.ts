import type { RecordItem } from '#lib/types.ts';

const recordModules = import.meta.glob<RecordItem>('./20??-??-??.ts', {
	eager: true,
	import: 'default'
});

export const records: RecordItem[] = Object.values(recordModules);
