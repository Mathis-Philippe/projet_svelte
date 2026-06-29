import type { PageServerLoad } from './$types';
import { fetchTrackDetail } from '$lib/server/deezer';

export const load: PageServerLoad = async ({ params }) => {
	const track = await fetchTrackDetail(params.id);
	return { track };
};
