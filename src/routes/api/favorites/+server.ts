import { json, type RequestHandler } from '@sveltejs/kit';
import type { FavoriteTrack } from '$lib/state/favorites.svelte';

// Ajoute un favori pour l'utilisateur connecté
export const POST: RequestHandler = async ({ request, locals }) => {
	const { session } = await locals.safeGetSession();
	if (!session) {
		return json({ error: 'Non authentifié' }, { status: 401 });
	}

	const body = (await request.json()) as Partial<FavoriteTrack>;
	if (typeof body.id !== 'number' || !body.title) {
		return json({ error: 'Données invalides' }, { status: 400 });
	}

	const { error } = await locals.supabase.from('favorites').upsert(
		{
			user_id: session.user.id,
			track_id: body.id,
			title: body.title,
			artist: body.artist ?? '',
			cover: body.cover ?? ''
		},
		{ onConflict: 'user_id,track_id' }
	);

	if (error) {
		return json({ error: error.message }, { status: 400 });
	}
	return json({ ok: true });
};

// Retire un favori.
export const DELETE: RequestHandler = async ({ url, locals }) => {
	const { session } = await locals.safeGetSession();
	if (!session) {
		return json({ error: 'Non authentifié' }, { status: 401 });
	}

	const trackId = Number(url.searchParams.get('id'));
	if (Number.isNaN(trackId)) {
		return json({ error: 'id manquant' }, { status: 400 });
	}

	const { error } = await locals.supabase
		.from('favorites')
		.delete()
		.eq('user_id', session.user.id)
		.eq('track_id', trackId);

	if (error) {
		return json({ error: error.message }, { status: 400 });
	}
	return json({ ok: true });
};
