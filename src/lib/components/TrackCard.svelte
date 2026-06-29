<script lang="ts">
	import type { Track } from '$lib/types';
	import FavoriteButton from './FavoriteButton.svelte';

	let { track }: { track: Track } = $props();
</script>

<div
	class="group flex flex-col justify-between rounded-2xl border border-slate-900 bg-slate-900/30 p-4 shadow-sm transition-all duration-300 hover:border-slate-800/80 hover:bg-slate-900/80 hover:shadow-md"
>
	<div class="space-y-3">
		<div class="relative aspect-square overflow-hidden rounded-xl bg-slate-800">
			<a href="/track/{track.id}" aria-label="Voir l'histoire de {track.title}">
				<img
					src={track.cover}
					alt="Pochette de {track.album}"
					loading="lazy"
					class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
				/>
			</a>
			<div class="absolute top-2 right-2">
				<FavoriteButton {track} />
			</div>
		</div>
		<div>
			<h3
				class="truncate text-sm font-semibold tracking-tight transition-colors group-hover:text-emerald-400 sm:text-base"
				title={track.title}
			>
				{track.title}
			</h3>
			<p class="mt-0.5 truncate text-xs text-slate-400 sm:text-sm">{track.artist}</p>
		</div>
	</div>
	<a
		href="/track/{track.id}"
		class="mt-4 block w-full rounded-xl bg-slate-800/50 py-2 text-center text-xs font-medium transition-all hover:bg-emerald-500 hover:text-slate-950"
	>
		Découvrir l'histoire
	</a>
</div>
