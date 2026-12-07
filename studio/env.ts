// The project and dataset for both the Studio and the CLI, read from studio/.env (see .env.example).
// SANITY_STUDIO_ variables are public: the Studio build includes them.
function required(name: string, value: string | undefined) {
	if (!value) {
		throw new Error(`${name} is not set. Copy studio/.env.example to studio/.env and fill it in.`);
	}
	return value;
}

export const projectId = required('SANITY_STUDIO_PROJECT_ID', process.env.SANITY_STUDIO_PROJECT_ID);
export const dataset = required('SANITY_STUDIO_DATASET', process.env.SANITY_STUDIO_DATASET);
