<script lang="ts">
	import { enhance } from '$app/forms';
	import { favorites } from '$lib/state/favorites.svelte';
	import type { ActionData, PageData } from './$types';

	let { data, form }: { data: PageData; form: ActionData } = $props();
	let submitting = $state(false);

	let mounted = $state(false);
	$effect(() => {
		mounted = true;
	});
	const favoritesCount = $derived(mounted ? favorites.items.length : 0);
</script>

<svelte:head><title>Mon profil — MusicHistory</title></svelte:head>

<div class="min-h-[calc(100vh-4rem)] bg-slate-950 text-slate-50">
	<div class="mx-auto max-w-2xl px-4 py-12 sm:px-6">
		<header class="mb-8 flex items-center gap-4">
			<div
				class="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-cyan-500 text-2xl font-black text-slate-950"
			>
				{(form?.username ?? data.profile.username ?? data.email ?? '?').charAt(0).toUpperCase()}
			</div>
			<div>
				<h1 class="text-2xl font-bold tracking-tight">Mon profil</h1>
				<p class="text-sm text-slate-400">{data.email}</p>
			</div>
		</header>

		<div class="mb-8 grid grid-cols-2 gap-4">
			<div class="rounded-2xl border border-slate-900 bg-slate-900/40 p-5">
				<p class="text-3xl font-black text-emerald-400">{favoritesCount}</p>
				<p class="text-xs text-slate-500">Favoris enregistrés</p>
			</div>
			<a
				href="/favorites"
				class="flex flex-col justify-center rounded-2xl border border-slate-900 bg-slate-900/40 p-5 text-sm font-semibold text-slate-300 transition-colors hover:border-emerald-500/40 hover:text-emerald-400"
			>
				Voir mes favoris →
			</a>
		</div>

		<section class="rounded-2xl border border-slate-800 bg-slate-900/40 p-6 sm:p-8">
			<h2 class="mb-5 text-lg font-bold">Informations du compte</h2>

			<form
				method="POST"
				action="?/update"
				use:enhance={() => {
					submitting = true;
					return async ({ update }) => {
						await update({ reset: false });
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
				{#if form?.success}
					<div
						class="rounded-lg border border-emerald-500/40 bg-emerald-500/10 p-3 text-sm text-emerald-300"
						role="status"
					>
						Profil mis à jour ✓
					</div>
				{/if}

				<div class="space-y-2">
					<label for="email" class="text-sm font-medium text-slate-300">Email</label>
					<input
						id="email"
						type="email"
						value={data.email}
						disabled
						class="w-full cursor-not-allowed rounded-lg border border-slate-800 bg-slate-950/50 px-4 py-2 text-slate-500"
					/>
				</div>

				<div class="space-y-2">
					<label for="username" class="text-sm font-medium text-slate-300">Nom d'utilisateur</label>
					<input
						id="username"
						name="username"
						type="text"
						value={form?.username ?? data.profile.username ?? ''}
						required
						class="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-2 text-white focus:border-emerald-500 focus:outline-none"
					/>
				</div>

				<div class="space-y-2">
					<label for="full_name" class="text-sm font-medium text-slate-300">Nom complet</label>
					<input
						id="full_name"
						name="full_name"
						type="text"
						value={form?.full_name ?? data.profile.full_name ?? ''}
						class="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-2 text-white focus:border-emerald-500 focus:outline-none"
					/>
				</div>

				<button
					type="submit"
					disabled={submitting}
					class="rounded-lg bg-emerald-500 px-5 py-2.5 font-semibold text-slate-950 transition-colors hover:bg-emerald-400 disabled:opacity-60"
				>
					{submitting ? 'Enregistrement...' : 'Enregistrer'}
				</button>
			</form>
		</section>
	</div>
</div>
