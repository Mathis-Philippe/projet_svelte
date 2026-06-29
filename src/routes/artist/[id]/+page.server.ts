import type { PageServerLoad } from './$types';
import { fetchArtist } from '$lib/server/deezer';

export const load: PageServerLoad = async ({ params }) => {
	const { artist, topTracks, albums } = await fetchArtist(params.id);
	return { artist, topTracks, albums };
};
