import { fail } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import type { Profile } from '$lib/types';

export const load: PageServerLoad = async ({ locals: { user, supabase } }) => {
	const { data } = await supabase
		.from('profiles')
		.select('id, username, full_name, updated_at')
		.eq('id', user!.id)
		.maybeSingle();

	const profile = (data as Profile | null) ?? {
		id: user!.id,
		username: (user!.user_metadata?.username as string) ?? '',
		full_name: ''
	};

	return { profile, email: user!.email };
};

export const actions: Actions = {
	update: async ({ request, locals: { user, supabase } }) => {
		const formData = await request.formData();
		const username = (formData.get('username') as string)?.trim();
		const fullName = (formData.get('full_name') as string)?.trim();

		if (!username || username.length < 3) {
			return fail(400, {
				username,
				full_name: fullName,
				error: "Le nom d'utilisateur fait au moins 3 caractères."
			});
		}

		const { error } = await supabase.from('profiles').upsert(
			{
				id: user!.id,
				username,
				full_name: fullName,
				updated_at: new Date().toISOString()
			},
			{ onConflict: 'id' }
		);

		if (error) {
			return fail(400, { username, full_name: fullName, error: error.message });
		}

		return { success: true, username, full_name: fullName };
	}
};
