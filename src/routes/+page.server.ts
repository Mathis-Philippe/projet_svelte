import type { PageServerLoad } from './$types';
import { fetchTracksPage, PER_PAGE } from '$lib/server/deezer';

export const load: PageServerLoad = async ({ url }) => {
	const q = url.searchParams.get('q')?.trim() ?? '';
	const page = Math.max(1, Number(url.searchParams.get('page') ?? '1') || 1);

	const { tracks, total, totalPages } = await fetchTracksPage(q, page);

	return { q, page, tracks, total, totalPages, perPage: PER_PAGE };
};
