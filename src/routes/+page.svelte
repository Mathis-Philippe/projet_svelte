<script lang="ts">
	import { goto } from '$app/navigation';
	import TrackCard from '$lib/components/TrackCard.svelte';
	import Pagination from '$lib/components/Pagination.svelte';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

	let searchTerm = $state(data.q);
	let sort = $state<'relevance' | 'title' | 'artist'>('relevance');
	let audioOnly = $state(false);

	// Tri et filtre côté client.
	const displayed = $derived.by(() => {
		let list = audioOnly ? data.tracks.filter((t) => t.preview) : data.tracks;
		if (sort === 'title') list = [...list].sort((a, b) => a.title.localeCompare(b.title));
		else if (sort === 'artist') list = [...list].sort((a, b) => a.artist.localeCompare(b.artist));
		return list;
	});

	let debounce: ReturnType<typeof setTimeout>;
	function runSearch(immediate = false) {
		clearTimeout(debounce);
		const go = () => {
			const term = searchTerm.trim();
			// Nouvelle recherche = retour page 1.
			goto(term ? `/?q=${encodeURIComponent(term)}` : '/', { keepFocus: true });
		};
		if (immediate) go();
		else debounce = setTimeout(go, 450);
	}
</script>

<svelte:head>
	<title>MusicHistory — L'histoire derrière chaque morceau</title>
	<meta
		name="description"
		content="Explore l'histoire de la musique : artistes, années de sortie, genres et anecdotes de production."
	/>
</svelte:head>

<!-- Hero -->
<section class="relative overflow-hidden">
	<div
		class="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_120%_at_50%_0%,rgba(16,185,129,0.12),transparent_70%)]"
	></div>
	<div
		class="pointer-events-none absolute inset-x-0 top-0 -z-10 h-px bg-gradient-to-r from-transparent via-emerald-500/30 to-transparent"
	></div>

	<div class="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6 sm:py-24">
		<span
			class="mb-5 inline-flex items-center gap-2 rounded-full border border-slate-800 bg-slate-900/60 px-3 py-1 text-xs font-medium text-slate-400"
		>
			<span class="h-1.5 w-1.5 rounded-full bg-emerald-400"></span>
			Propulsé par l'API Deezer
		</span>
		<h1 class="text-4xl font-black tracking-tighter text-balance sm:text-6xl">
			L'histoire derrière <span
				class="bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent"
				>chaque morceau</span
			>
		</h1>
		<p class="mx-auto mt-5 max-w-xl text-sm text-balance text-slate-400 sm:text-base">
			Recherche un titre ou un artiste, et plonge dans son année de sortie, son genre, ses musiciens
			et un extrait audio.
		</p>

		<form
			onsubmit={(e) => {
				e.preventDefault();
				runSearch(true);
			}}
			class="relative mx-auto mt-9 max-w-xl"
			role="search"
		>
			<div class="pointer-events-none absolute inset-y-0 left-4 flex items-center text-slate-500">
				<svg
					xmlns="http://www.w3.org/2000/svg"
					fill="none"
					viewBox="0 0 24 24"
					stroke-width="2"
					stroke="currentColor"
					class="h-5 w-5"
				>
					<path
						stroke-linecap="round"
						stroke-linejoin="round"
						d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
					/>
				</svg>
			</div>
			<input
				type="search"
				bind:value={searchTerm}
				oninput={() => runSearch()}
				placeholder="Bohemian Rhapsody, Daft Punk, jazz..."
				aria-label="Rechercher un morceau ou un artiste"
				class="w-full rounded-2xl border border-slate-800 bg-slate-900/70 py-3.5 pr-28 pl-12 text-sm text-slate-100 placeholder-slate-500 shadow-lg shadow-black/20 transition-all focus:border-emerald-500/60 focus:ring-4 focus:ring-emerald-500/10 focus:outline-none"
			/>
			<button
				type="submit"
				class="absolute top-2 right-2 bottom-2 rounded-xl bg-emerald-500 px-5 text-sm font-semibold text-slate-950 transition-colors hover:bg-emerald-400"
			>
				Chercher
			</button>
		</form>
	</div>
</section>

<main class="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
	<!-- En-tête de section + filtres -->
	<div
		class="mb-6 flex flex-col gap-4 border-b border-slate-900 pb-4 sm:flex-row sm:items-end sm:justify-between"
	>
		<div>
			<h2 class="text-xl font-bold tracking-tight text-slate-100">
				{#if data.q}
					Résultats pour <span class="text-emerald-400">« {data.q} »</span>
				{:else}
					Top du moment
				{/if}
			</h2>
			<p class="mt-1 text-xs text-slate-500">
				{data.total.toLocaleString('fr-FR')} morceau{data.total > 1 ? 'x' : ''} · page {data.page}/{data.totalPages}
			</p>
		</div>

		<div class="flex flex-wrap items-center gap-3 text-xs">
			<label
				class="flex cursor-pointer items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/60 px-3 py-1.5 text-slate-400"
			>
				<input
					type="checkbox"
					bind:checked={audioOnly}
					class="rounded border-slate-700 bg-slate-900 text-emerald-500 focus:ring-emerald-500/30"
				/>
				Avec extrait
			</label>
			<label
				class="flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/60 px-3 py-1.5 text-slate-400"
			>
				Trier
				<select
					bind:value={sort}
					class="bg-transparent text-slate-200 focus:outline-none [&>option]:bg-slate-900"
				>
					<option value="relevance">Pertinence</option>
					<option value="title">Titre A-Z</option>
					<option value="artist">Artiste A-Z</option>
				</select>
			</label>
		</div>
	</div>

	{#if displayed.length === 0}
		<div class="py-24 text-center text-sm text-slate-500">
			Aucun morceau trouvé{data.q ? ` pour « ${data.q} »` : ''}.
		</div>
	{:else}
		<div class="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 md:grid-cols-4 lg:grid-cols-5">
			{#each displayed as track (track.id)}
				<TrackCard {track} />
			{/each}
		</div>
	{/if}

	<Pagination current={data.page} totalPages={data.totalPages} query={data.q} />
</main>
