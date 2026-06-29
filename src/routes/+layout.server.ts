import type { LayoutServerLoad } from './$types';
import type { FavoriteRow } from '$lib/types';

export const load: LayoutServerLoad = async ({ locals: { session, user, supabase } }) => {
	let favorites: FavoriteRow[] = [];

	if (user) {
		const { data } = await supabase
			.from('favorites')
			.select('track_id, title, artist, cover, created_at')
			.order('created_at', { ascending: false });
		favorites = (data as FavoriteRow[] | null) ?? [];
	}

	return { session, user, favorites };
};