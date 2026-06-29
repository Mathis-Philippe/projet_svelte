<script lang="ts">
	import { enhance } from '$app/forms';
	import type { ActionData } from './$types';

	let { form }: { form: ActionData } = $props();
	let submitting = $state(false);
</script>

<svelte:head><title>Inscription — MusicHistory</title></svelte:head>

<div
	class="flex min-h-[calc(100vh-4rem)] items-center justify-center bg-slate-950 p-4 text-slate-50"
>
	<div
		class="w-full max-w-md space-y-6 rounded-2xl border border-slate-800 bg-slate-900/60 p-8 shadow-xl"
	>
		<div class="space-y-2 text-center">
			<h1 class="text-3xl font-bold tracking-tight text-emerald-400">Inscription</h1>
			<p class="text-sm text-slate-400">Crée ton compte pour sauvegarder tes morceaux préférés.</p>
		</div>

		{#if form?.success}
			<div
				class="rounded-lg border border-emerald-500/40 bg-emerald-500/10 p-4 text-center text-sm text-emerald-300"
				role="status"
			>
				Compte créé ! Vérifie ta boîte mail pour confirmer ton adresse, puis
				<a href="/login" class="font-semibold underline">connecte-toi</a>.
			</div>
		{:else}
			<form
				method="POST"
				action="?/register"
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
					<label for="username" class="text-sm font-medium text-slate-300">Nom d'utilisateur</label>
					<input
						id="username"
						name="username"
						type="text"
						autocomplete="username"
						value={form?.username ?? ''}
						required
						class="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-2 text-white focus:border-emerald-500 focus:outline-none"
					/>
				</div>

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
						autocomplete="new-password"
						required
						class="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-2 text-white focus:border-emerald-500 focus:outline-none"
					/>
				</div>

				<div class="space-y-2">
					<label for="confirm" class="text-sm font-medium text-slate-300"
						>Confirmer le mot de passe</label
					>
					<input
						id="confirm"
						name="confirm"
						type="password"
						autocomplete="new-password"
						required
						class="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-2 text-white focus:border-emerald-500 focus:outline-none"
					/>
				</div>

				<button
					type="submit"
					disabled={submitting}
					class="w-full rounded-lg bg-emerald-500 px-4 py-2.5 font-semibold text-slate-950 transition-colors hover:bg-emerald-400 disabled:opacity-60"
				>
					{submitting ? 'Création...' : "S'inscrire"}
				</button>
			</form>

			<p class="text-center text-sm text-slate-400">
				Déjà un compte ?
				<a href="/login" class="font-semibold text-emerald-400 hover:underline">Connexion</a>
			</p>
		{/if}
	</div>
</div>
