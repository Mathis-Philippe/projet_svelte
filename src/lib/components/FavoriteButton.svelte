<script lang="ts">
	import { favorites, type FavoriteTrack } from '$lib/state/favorites.svelte';
	import { goto } from '$app/navigation';
	import { page } from '$app/state';

	let { track, size = 'sm' }: { track: FavoriteTrack; size?: 'sm' | 'lg' } = $props();

	let busy = $state(false);
	let errorMsg = $state<string | null>(null);
	const isFav = $derived(favorites.has(track.id));

	async function onClick(event: MouseEvent) {
		event.preventDefault();
		event.stopPropagation();

		if (!page.data.user) {
			goto('/login');
			return;
		}

		busy = true;
		errorMsg = null;
		try {
			await favorites.toggle(track);
		} catch (err) {
			errorMsg = err instanceof Error ? err.message : 'Erreur';
			console.error('[favoris]', errorMsg);
		} finally {
			busy = false;
		}
	}
</script>

<button
	type="button"
	onclick={onClick}
	disabled={busy}
	aria-pressed={isFav}
	aria-label={isFav ? 'Retirer des favoris' : 'Ajouter aux favoris'}
	title={errorMsg ?? (isFav ? 'Retirer des favoris' : 'Ajouter aux favoris')}
	class="inline-flex items-center justify-center rounded-full backdrop-blur-sm transition-all disabled:opacity-50
		{size === 'lg' ? 'h-11 w-11' : 'h-8 w-8'}
		{errorMsg
		? 'bg-amber-500/90 text-slate-950 ring-2 ring-amber-400'
		: isFav
			? 'bg-rose-500/90 text-white hover:bg-rose-500'
			: 'bg-slate-950/60 text-slate-300 hover:bg-slate-900 hover:text-rose-400'}"
>
	<svg
		xmlns="http://www.w3.org/2000/svg"
		viewBox="0 0 24 24"
		fill={isFav ? 'currentColor' : 'none'}
		stroke="currentColor"
		stroke-width="2"
		class={size === 'lg' ? 'h-5 w-5' : 'h-4 w-4'}
	>
		<path
			stroke-linecap="round"
			stroke-linejoin="round"
			d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z"
		/>
	</svg>
</button>
