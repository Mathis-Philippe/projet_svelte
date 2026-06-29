<script lang="ts">
	import FavoriteButton from '$lib/components/FavoriteButton.svelte';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
	const track = $derived(data.track);

	const year = $derived(track.releaseDate ? track.releaseDate.split('-')[0] : '—');

	const durationLabel = $derived.by(() => {
		if (!track.duration) return '—';
		const m = Math.floor(track.duration / 60);
		const s = (track.duration % 60).toString().padStart(2, '0');
		return `${m}:${s}`;
	});

	const summary = $derived.by(() => {
		const parts: string[] = [];
		parts.push(
			`« ${track.title} » est un titre de ${track.artist}, issu de l'album « ${track.album} »` +
				(year !== '—' ? `, sorti en ${year}.` : '.')
		);
		if (track.genres.length) {
			parts.push(`Il s'inscrit dans le registre ${track.genres.slice(0, 3).join(', ')}.`);
		}
		if (track.label) {
			parts.push(`L'album a été publié sous le label ${track.label}.`);
		}
		if (track.contributors.length > 1) {
			parts.push(
				`On y retrouve la contribution de ${track.contributors
					.slice(0, 3)
					.map((c) => c.name)
					.join(', ')}.`
			);
		}
		return parts.join(' ');
	});

	const description = $derived(track.story ?? summary);
</script>

<svelte:head><title>{track.title} — {track.artist} | MusicHistory</title></svelte:head>

<div class="relative min-h-[calc(100vh-4rem)] overflow-hidden bg-slate-950 pb-24 text-slate-50">
	<div
		class="pointer-events-none absolute top-0 left-1/2 -z-10 h-[500px] w-full max-w-7xl -translate-x-1/2 bg-gradient-to-b from-emerald-500/10 via-transparent to-transparent blur-3xl"
	></div>

	<header class="mx-auto flex h-16 max-w-6xl items-center px-4 sm:px-6 lg:px-8">
		<a
			href="/"
			class="group inline-flex items-center gap-2 text-sm font-medium text-slate-400 transition-colors hover:text-emerald-400"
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
			Retour à la recherche
		</a>
	</header>

	<main
		class="mx-auto mt-4 grid max-w-5xl grid-cols-1 items-start gap-10 px-4 sm:px-6 md:grid-cols-3 lg:mt-10 lg:gap-16 lg:px-8"
	>
		<!-- Colonne pochette + audio -->
		<div class="space-y-6 md:sticky md:top-24 md:col-span-1">
			<div
				class="relative mx-auto aspect-square w-full max-w-sm overflow-hidden rounded-2xl border border-slate-800/60 bg-slate-900 shadow-2xl"
			>
				<img
					src={track.albumCover}
					alt="Pochette de {track.album}"
					class="h-full w-full object-cover"
				/>
				<div class="absolute top-3 right-3">
					<FavoriteButton
						track={{ id: track.id, title: track.title, artist: track.artist, cover: track.cover }}
						size="lg"
					/>
				</div>
			</div>

			{#if track.preview}
				<div
					class="mx-auto max-w-sm space-y-3 rounded-2xl border border-slate-800/80 bg-slate-900/60 p-5 shadow-xl backdrop-blur-md"
				>
					<div class="flex items-center justify-between">
						<span class="text-[10px] font-bold tracking-widest text-slate-500 uppercase"
							>Extrait audio</span
						>
						<span class="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400"></span>
					</div>
					<audio controls src={track.preview} class="h-9 w-full">
						Votre navigateur ne supporte pas l'élément audio.
					</audio>
				</div>
			{/if}
		</div>

		<!-- Colonne infos -->
		<div class="space-y-10 md:col-span-2">
			<div class="space-y-4 border-b border-slate-900 pb-6 text-center md:text-left">
				<div class="flex flex-wrap items-center justify-center gap-2 md:justify-start">
					{#each track.genres.slice(0, 3) as genre (genre)}
						<span
							class="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-400"
						>
							{genre}
						</span>
					{/each}
				</div>
				<h1
					class="text-3xl leading-tight font-black tracking-tight text-white sm:text-4xl lg:text-5xl"
				>
					{track.title}
				</h1>

				<div
					class="flex flex-wrap items-center justify-center gap-4 text-sm text-slate-300 md:justify-start"
				>
					<a
						href="/artist/{track.artistId}"
						class="flex items-center gap-2.5 rounded-full border border-slate-800/80 bg-slate-900/80 py-1 pr-3 pl-1 transition-colors hover:border-emerald-500/40 hover:bg-slate-900"
					>
						<img
							src={track.artistPicture}
							alt={track.artist}
							class="h-7 w-7 rounded-full object-cover ring-1 ring-slate-800"
						/>
						<span class="font-bold text-slate-200">{track.artist}</span>
					</a>
					<span class="text-slate-400"
						>Album <span class="font-medium text-slate-200">{track.album}</span></span
					>
				</div>
			</div>

			<!-- Fiche technique -->
			<section class="grid grid-cols-2 gap-4 sm:grid-cols-4">
				<div class="rounded-xl border border-slate-900 bg-slate-900/40 p-4">
					<p class="text-[11px] font-bold tracking-wider text-slate-500 uppercase">Année</p>
					<p class="mt-1 text-lg font-bold text-slate-200">{year}</p>
				</div>
				<div class="rounded-xl border border-slate-900 bg-slate-900/40 p-4">
					<p class="text-[11px] font-bold tracking-wider text-slate-500 uppercase">Durée</p>
					<p class="mt-1 text-lg font-bold text-slate-200">{durationLabel}</p>
				</div>
				<div class="rounded-xl border border-slate-900 bg-slate-900/40 p-4">
					<p class="text-[11px] font-bold tracking-wider text-slate-500 uppercase">Tempo</p>
					<p class="mt-1 text-lg font-bold text-slate-200">
						{track.bpm ? `${track.bpm} BPM` : '—'}
					</p>
				</div>
				<div class="rounded-xl border border-slate-900 bg-slate-900/40 p-4">
					<p class="text-[11px] font-bold tracking-wider text-slate-500 uppercase">Label</p>
					<p class="mt-1 truncate text-sm font-semibold text-slate-200" title={track.label}>
						{track.label || '—'}
					</p>
				</div>
			</section>

			<!-- Résumé -->
			<section class="space-y-4">
				<h2
					class="flex items-center gap-2 text-lg font-bold tracking-wider text-emerald-400 uppercase"
				>
					<svg
						xmlns="http://www.w3.org/2000/svg"
						fill="none"
						viewBox="0 0 24 24"
						stroke-width="2.5"
						stroke="currentColor"
						class="h-5 w-5"
					>
						<path
							stroke-linecap="round"
							stroke-linejoin="round"
							d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25"
						/>
					</svg>
					{track.story ? 'Histoire' : 'Contexte'}
				</h2>
				<div class="rounded-2xl border border-slate-900 bg-slate-900/20 p-6 shadow-inner sm:p-8">
					<p class="text-base leading-relaxed text-slate-300 sm:text-lg">{description}</p>
					{#if track.story}
						<p class="mt-3 text-xs text-slate-600">Source : Wikipédia</p>
					{/if}
				</div>
			</section>

			<!-- Musiciens / contributeurs (cliquables vers la page artiste) -->
			{#if track.contributors.length}
				<section class="space-y-4">
					<h2 class="text-lg font-bold tracking-wider text-emerald-400 uppercase">Musiciens</h2>
					<div class="flex flex-wrap gap-3">
						{#each track.contributors as person (person.id)}
							<a
								href="/artist/{person.id}"
								class="group flex items-center gap-2.5 rounded-full border border-slate-800 bg-slate-900/60 py-1.5 pr-4 pl-1.5 transition-colors hover:border-emerald-500/40 hover:bg-slate-900"
							>
								<img
									src={person.picture}
									alt={person.name}
									class="h-8 w-8 rounded-full object-cover ring-1 ring-slate-800"
								/>
								<div class="leading-tight">
									<p class="text-sm font-semibold text-slate-200 group-hover:text-emerald-400">
										{person.name}
									</p>
									<p class="text-[11px] text-slate-500 capitalize">{person.role}</p>
								</div>
							</a>
						{/each}
					</div>
				</section>
			{/if}
		</div>
	</main>
</div>
