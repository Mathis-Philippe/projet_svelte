<script lang="ts">
	import { enhance } from '$app/forms';
	import type { ActionData } from './$types';

	let { form }: { form: ActionData } = $props();
	let submitting = $state(false);
</script>

<svelte:head><title>Connexion — MusicHistory</title></svelte:head>

<div
	class="flex min-h-[calc(100vh-4rem)] items-center justify-center bg-slate-950 p-4 text-slate-50"
>
	<div
		class="w-full max-w-md space-y-6 rounded-2xl border border-slate-800 bg-slate-900/60 p-8 shadow-xl"
	>
		<div class="space-y-2 text-center">
			<h1 class="text-3xl font-bold tracking-tight text-emerald-400">Connexion</h1>
			<p class="text-sm text-slate-400">Accède à tes favoris et à ton historique musical.</p>
		</div>

		<form
			method="POST"
			action="?/login"
			use:enhance={() => {
				submitting = true;
				return async ({ update }) => {
					await update();
					submitting = false;
				};
			}}
			class="space-y-4"
		>
			{#if form?.error}
				<div
					class="rounded-lg border border-rose-500/40 bg-rose-500/10 p-3 text-sm text-rose-400"
					role="alert"
				>
					{form.error}
				</div>
			{/if}

			<div class="space-y-2">
				<label for="email" class="text-sm font-medium text-slate-300">Adresse email</label>
				<input
					id="email"
					name="email"
					type="email"
					autocomplete="email"
					placeholder="nom@exemple.com"
					value={form?.email ?? ''}
					required
					class="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-2 text-white focus:border-emerald-500 focus:outline-none"
				/>
			</div>

			<div class="space-y-2">
				<label for="password" class="text-sm font-medium text-slate-300">Mot de passe</label>
				<input
					id="password"
					name="password"
					type="password"
					autocomplete="current-password"
					required
					class="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-2 text-white focus:border-emerald-500 focus:outline-none"
				/>
			</div>

			<button
				type="submit"
				disabled={submitting}
				class="w-full rounded-lg bg-emerald-500 px-4 py-2.5 font-semibold text-slate-950 transition-colors hover:bg-emerald-400 disabled:opacity-60"
			>
				{submitting ? 'Connexion...' : 'Se connecter'}
			</button>
		</form>

		<p class="text-center text-sm text-slate-400">
			Pas encore de compte ?
			<a href="/register" class="font-semibold text-emerald-400 hover:underline">Inscription</a>
		</p>
	</div>
</div>
