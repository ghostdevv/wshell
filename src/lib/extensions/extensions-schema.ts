import * as v from 'valibot';

export const extensionSchema = v.object({
	id: v.pipe(v.string(), v.description('unique extension id')),
	components: v.array(
		v.pipe(
			v.object({
				id: v.pipe(
					v.string(),
					v.description(
						'unique component id, will be appended onto the extension id',
					),
				),
				type: v.pipe(
					v.union([v.literal('bar')]),
					v.description('the type of window this component supports'),
				),
			}),
			v.description(
				'A UI component that can be composed onto specific parts of the shell',
			),
		),
	),
});
