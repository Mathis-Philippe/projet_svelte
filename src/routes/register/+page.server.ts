import { fail, redirect } from '@sveltejs/kit';
import type { Actions } from './$types';

export const actions: Actions = {
	register: async ({ request, locals }) => {
		const formData = await request.formData();
		const email = formData.get('email') as string;
		const password = formData.get('password') as string;
		const confirm = formData.get('confirm') as string;
		const username = (formData.get('username') as string)?.trim();

		if (!email || !password || !username) {
			return fail(400, { email, username, error: 'Tous les champs sont obligatoires.' });
		}
		if (username.length < 3) {
			return fail(400, {
				email,
				username,
				error: "Le nom d'utilisateur fait au moins 3 caractères."
			});
		}
		if (password.length < 6) {
			return fail(400, { email, username, error: 'Le mot de passe fait au moins 6 caractères.' });
		}
		if (password !== confirm) {
			return fail(400, { email, username, error: 'Les mots de passe ne correspondent pas.' });
		}

		const { data, error } = await locals.supabase.auth.signUp({
			email,
			password,
			options: { data: { username } }
		});

		if (error) {
			return fail(400, { email, username, error: 'Inscription impossible : ' + error.message });
		}

		if (data.user) {
			await locals.supabase
				.from('profiles')
				.upsert({ id: data.user.id, username }, { onConflict: 'id' });
		}

		if (!data.session) {
			return { success: true, needsConfirmation: true };
		}

		throw redirect(303, '/');
	}
};
