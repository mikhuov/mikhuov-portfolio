import type {
	HomeQueryResult,
	PipelineDiagram,
	SettingsQueryResult
} from './sanity/sanity.types.ts';

export type Settings = NonNullable<SettingsQueryResult>;
export type Home = NonNullable<HomeQueryResult>;
export type Profile = NonNullable<Home['profile']>;
export type FeaturedProject = NonNullable<Home['projects']>[number];
export type Diagram = PipelineDiagram;
