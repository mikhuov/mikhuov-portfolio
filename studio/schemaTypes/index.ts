import { artPage } from './artPage';
import { artwork } from './artwork';
import { experience } from './experience';
import { homePage } from './homePage';
import { pipelineDiagram } from './pipelineDiagram';
import { project } from './project';
import { siteSettings } from './siteSettings';

export const singletonTypes = ['siteSettings', 'homePage', 'artPage'];

export const schemaTypes = [
	siteSettings,
	homePage,
	artPage,
	project,
	experience,
	artwork,
	pipelineDiagram
];
