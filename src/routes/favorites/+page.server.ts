import type { PageServerLoad } from './$types';
import type { FavoriteRow } from '$lib/types';

export const load: PageServerLoad = async ({ locals: { user, supabase } }) => {
	const { data, error } = await supabase
		.from('favorites')
		.select('track_id, title, artist, cover, created_at')
		.eq('user_id', user!.id)
		.order('created_at', { ascending: false });

	return {
		favorites: (data as FavoriteRow[] | null) ?? [],
		loadError: error ? 'Impossible de charger tes favoris.' : null
	};
};
