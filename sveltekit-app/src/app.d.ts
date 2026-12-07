// See https://svelte.dev/docs/kit/types#app.d.ts
declare global {
	namespace App {
		interface PageData {
			siteUrl: string;
			indexable: boolean;
		}
	}
}

export {};
