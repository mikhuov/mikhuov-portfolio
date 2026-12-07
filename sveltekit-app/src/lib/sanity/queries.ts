import { defineQuery } from 'groq';

// Reference lists skip documents that are not published (Sanity keeps a reference to a draft as a
// weak reference, which resolves to null), so pages never receive null entries.

export const settingsQuery = defineQuery(`*[_id == "siteSettings"][0]{
	name,
	role,
	logo,
	navigation[]{ _key, label, href },
	github,
	linkedin,
	"cvUrl": cv.asset->url,
	repository,
	footerText,
	labels
}`);

export const homeQuery = defineQuery(`*[_id == "homePage"][0]{
	eyebrow,
	intro,
	workLinkLabel,
	profile,
	workTitle,
	workSubtitle,
	"projects": featuredProjects[defined(@->slug.current)]->{
		_id,
		title,
		"slug": slug.current,
		category,
		status,
		summary,
		theme,
		cover,
		diagram,
		facts[]{ _key, label, value }
	},
	experienceEyebrow,
	experienceTitle,
	experienceIntro,
	"experience": experience[defined(@->_id)]->{
		_id,
		role,
		company,
		period,
		description,
		logo,
		"slug": slug.current
	},
	experienceLinkLabel
}`);

export const projectQuery = defineQuery(`*[_type == "project" && slug.current == $slug][0]{
	_id,
	title,
	"slug": slug.current,
	category,
	status,
	summary,
	theme,
	cover,
	diagram,
	technologies,
	github,
	live,
	body
}`);

export const experienceQuery = defineQuery(`*[_type == "experience" && slug.current == $slug][0]{
	_id,
	role,
	company,
	period,
	description,
	logo,
	about,
	screenshots[]{ _key, title, images[]{ _key, asset, alt, caption } }
}`);

export const artQuery = defineQuery(`*[_id == "artPage"][0]{
	eyebrow,
	title,
	intro,
	"artworks": artworks[defined(@->_id)]->{ _id, title, caption, image },
	teaserTitle,
	teaserText,
	teaserLinkLabel
}`);

export const sitemapQuery =
	defineQuery(`*[_type in ["project", "experience"] && defined(slug.current)]{
	_type,
	"slug": slug.current,
	_updatedAt
}`);
