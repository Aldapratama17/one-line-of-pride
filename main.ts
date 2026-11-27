import { mkdirSync, writeFileSync } from 'fs';
import { dirname } from 'path';

const line = "At 4 a.m. the baker pulled her forty-third test loaf, finally heard the hollow knock she'd been chasing all night, and laughed alone in the dark kitchen.";

if (line.length > 240) {
  console.error(`Line exceeds 240 characters: ${line.length}`);
  process.exit(1);
}

const outPath = '/output/entry.txt';
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, line, 'utf8');
