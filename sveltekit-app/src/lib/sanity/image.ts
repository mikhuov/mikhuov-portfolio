import { createImageUrlBuilder } from '@sanity/image-url';

import { dataset, projectId } from './config.ts';

type SanityImage = { asset?: { _ref: string } | null };

const builder = createImageUrlBuilder({ projectId, dataset });

export function urlFor(image: SanityImage) {
	return builder.image(image).auto('format');
}

/** Link previews need a raster image: SVG uploads become PNG, everything else JPG. */
export function shareImageUrl(image: SanityImage) {
	const format = image.asset?._ref.endsWith('-svg') ? 'png' : 'jpg';
	return builder.image(image).width(1200).height(630).format(format).url();
}

/** Company logos: an SVG is served as it is, anything else tall enough to stay sharp as a page title. */
export function logoUrl(image: SanityImage) {
	return image.asset?._ref.endsWith('-svg')
		? builder.image(image).url()
		: urlFor(image).height(256).url();
}

/** Reads the original size from an asset reference like `image-<hash>-1200x800-png`. */
export function imageDimensions(image: SanityImage) {
	const [width, height] = (image.asset?._ref.split('-')[2] ?? '0x0').split('x').map(Number);
	return { width, height };
}
