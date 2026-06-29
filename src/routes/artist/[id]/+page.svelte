<script lang="ts">
	import TrackCard from '$lib/components/TrackCard.svelte';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
	const { artist, topTracks, albums } = $derived(data);

	const fanLabel = $derived(artist.nbFan ? artist.nbFan.toLocaleString('fr-FR') : '—');

	function albumYear(date: string): string {
		return date ? date.split('-')[0] : '';
	}
</script>

<svelte:head><title>{artist.name} — MusicHistory</title></svelte:head>

<div class="relative overflow-hidden pb-20">
	<!-- Bandeau visuel basé sur la photo de l'artiste -->
	<div class="relative h-56 sm:h-72">
		{#if artist.picture}
			<img
				src={artist.picture}
				alt=""
				class="h-full w-full object-cover opacity-300"
				aria-hidden="true"
			/>
		{/if}
		<div
			class="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/70 to-transparent"
		></div>
		<div class="absolute top-0 left-0 p-4 sm:p-6">
			<a
				href="/"
				class="group inline-flex items-center gap-2 rounded-full bg-slate-950/60 px-3 py-1.5 text-sm font-medium text-slate-200 backdrop-blur-sm transition-colors hover:text-emerald-400"
			>
				<svg
					xmlns="http://www.w3.org/2000/svg"
					fill="none"
					viewBox="0 0 24 24"
					stroke-width="2.5"
					stroke="currentColor"
					class="h-4 w-4 transition-transform group-hover:-translate-x-1"
				>
					<path
						stroke-linecap="round"
						stroke-linejoin="round"
						d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18"
					/>
				</svg>
				Retour
			</a>
		</div>
	</div>

	<div class="mx-auto -mt-24 max-w-5xl px-4 pt-25 sm:px-6 lg:px-8">
		<!-- Identité artiste -->
		<header
			class="flex flex-col items-center gap-5 text-center sm:flex-row sm:items-end sm:text-left"
		>
			<img
				src={artist.picture}
				alt={artist.name}
				class="h-36 w-36 rounded-2xl border-4 border-slate-950 object-cover shadow-2xl sm:h-44 sm:w-44"
			/>
			<div class="space-y-2 pb-2">
				<span class="text-xs font-bold tracking-widest text-emerald-400 uppercase">Artiste</span>
				<h1 class="text-3xl font-black tracking-tight text-white sm:text-5xl">{artist.name}</h1>
				<div class="flex items-center justify-center gap-4 text-sm text-slate-400 sm:justify-start">
					<span><strong class="text-slate-200">{artist.nbAlbum}</strong> albums</span>
					<span class="text-slate-700">·</span>
					<span><strong class="text-slate-200">{fanLabel}</strong> fans</span>
				</div>
			</div>
		</header>

		<!-- Biographie -->
		<section class="mt-10">
			<h2 class="mb-3 text-lg font-bold tracking-wider text-emerald-400 uppercase">Biographie</h2>
			<div class="rounded-2xl border border-slate-900 bg-slate-900/30 p-6 sm:p-8">
				{#if artist.bio}
					<p class="leading-relaxed text-slate-300">{artist.bio}</p>
					<p class="mt-3 text-xs text-slate-600">Source : Wikipédia</p>
				{:else}
					<p class="leading-relaxed text-slate-400">
						{artist.name} compte {artist.nbAlbum} albums et {fanLabel} fans sur Deezer. Aucune biographie
						détaillée n'a été trouvée pour cet artiste.
					</p>
				{/if}
			</div>
		</section>

		<!-- Titres populaires -->
		{#if topTracks.length}
			<section class="mt-12">
				<h2 class="mb-5 text-lg font-bold tracking-wider text-emerald-400 uppercase">
					Titres populaires
				</h2>
				<div class="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 md:grid-cols-4 lg:grid-cols-5">
					{#each topTracks as track (track.id)}
						<TrackCard {track} />
					{/each}
				</div>
			</section>
		{/if}

		<!-- Albums -->
		{#if albums.length}
			<section class="mt-12">
				<h2 class="mb-5 text-lg font-bold tracking-wider text-emerald-400 uppercase">Albums</h2>
				<div class="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 md:grid-cols-4 lg:grid-cols-5">
					{#each albums as album (album.id)}
						<div
							class="rounded-2xl border border-slate-900 bg-slate-900/30 p-3 transition-colors hover:border-slate-800/80"
						>
							<div class="relative aspect-square overflow-hidden rounded-xl bg-slate-800">
								<img
									src={album.cover}
									alt="Pochette de {album.title}"
									loading="lazy"
									class="h-full w-full object-cover"
								/>
							</div>
							<h3 class="mt-2 truncate text-sm font-semibold text-slate-200" title={album.title}>
								{album.title}
							</h3>
							<p class="mt-0.5 text-xs text-slate-500">
								{albumYear(album.releaseDate)}{album.recordType && album.recordType !== 'album'
									? ` · ${album.recordType}`
									: ''}
							</p>
						</div>
					{/each}
				</div>
			</section>
		{/if}
	</div>
</div>
