import type { StructureResolver } from 'sanity/structure';

const singletons = [
	{ id: 'siteSettings', title: 'Site settings' },
	{ id: 'homePage', title: 'Home page' },
	{ id: 'artPage', title: 'Art page' }
];

export const structure: StructureResolver = (S) =>
	S.list()
		.title('Content')
		.items([
			...singletons.map(({ id, title }) =>
				S.listItem().title(title).id(id).child(S.document().schemaType(id).documentId(id))
			),
			S.divider(),
			S.documentTypeListItem('project').title('Projects'),
			S.documentTypeListItem('experience').title('Experience'),
			S.documentTypeListItem('artwork').title('Artworks')
		]);
