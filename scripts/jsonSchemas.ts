import { extensionSchema } from '../src/lib/extensions/extensions-schema.ts';
import { toJsonSchema, type JSONSchema7 } from '@valibot/to-json-schema';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { format } from 'prettier';
import { join } from 'node:path';

const SCHEMA_DIR = join(import.meta.dirname, '../schemas');

if (!existsSync(SCHEMA_DIR)) {
	await mkdir(SCHEMA_DIR, { recursive: true });
}

async function stringifySchema(schema: JSONSchema7) {
	const prettierConfig = JSON.parse(
		await readFile(join(import.meta.dirname, '../.prettierrc'), 'utf-8'),
	);

	return await format(JSON.stringify(schema), {
		...prettierConfig,
		parser: 'json',
	});
}

await writeFile(
	join(SCHEMA_DIR, './extension.schema.json'),
	await stringifySchema(toJsonSchema(extensionSchema)),
	'utf-8',
);
