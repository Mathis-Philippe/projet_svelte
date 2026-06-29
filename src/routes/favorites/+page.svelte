<script lang="ts">
	import TrackCard from '$lib/components/TrackCard.svelte';
	import { favorites } from '$lib/state/favorites.svelte';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

	let mounted = $state(false);
	$effect(() => {
		mounted = true;
	});

	const list = $derived(
		mounted
			? favorites.items
			: data.favorites.map((f) => ({
					id: f.track_id,
					title: f.title,
					artist: f.artist,
					cover: f.cover
				}))
	);
</script>

<svelte:head><title>Mes favoris — MusicHistory</title></svelte:head>

<div class="min-h-[calc(100vh-4rem)] bg-slate-950 text-slate-50">
	<main class="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
		<header class="mb-8 border-b border-slate-900 pb-4">
			<h1 class="text-2xl font-bold tracking-tight sm:text-3xl">Mes favoris</h1>
			<p class="mt-1 text-sm text-slate-400">
				{list.length} morceau{list.length > 1 ? 'x' : ''} sauvegardé{list.length > 1 ? 's' : ''}
			</p>
		</header>

		{#if data.loadError}
			<div
				class="rounded-2xl border border-rose-500/20 bg-rose-500/10 p-4 text-center text-sm text-rose-400"
			>
				{data.loadError}
			</div>
		{:else if list.length === 0}
			<div class="py-24 text-center">
				<p class="text-sm text-slate-500">Tu n'as pas encore de favori.</p>
				<a
					href="/"
					class="mt-4 inline-block rounded-full bg-emerald-500 px-6 py-2 text-sm font-semibold text-slate-950 transition-colors hover:bg-emerald-400"
				>
					Explorer la musique
				</a>
			</div>
		{:else}
			<div class="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6 md:grid-cols-4 lg:grid-cols-5">
				{#each list as track (track.id)}
					<TrackCard track={{ ...track, album: '', preview: '' }} />
				{/each}
			</div>
		{/if}
	</main>
</div>
