<script lang="ts">
	import '../app.css';
	import { favorites } from '$lib/state/favorites.svelte';
	import { enhance } from '$app/forms';
	import { page } from '$app/state';
	import type { LayoutData } from './$types';

	let { children, data }: { children: import('svelte').Snippet; data: LayoutData } = $props();

	let mounted = $state(false);
	$effect(() => {
		mounted = true;
		favorites.hydrate(
			data.favorites.map((f) => ({
				id: f.track_id,
				title: f.title,
				artist: f.artist,
				cover: f.cover
			}))
		);
	});

	const favCount = $derived(mounted ? favorites.items.length : 0);
	const userInitial = $derived((data.user?.email ?? '?').charAt(0).toUpperCase());

	function isActive(href: string): boolean {
		return href === '/' ? page.url.pathname === '/' : page.url.pathname.startsWith(href);
	}
</script>

<header class="sticky top-0 z-50 border-b border-slate-800/60 bg-slate-950/70 backdrop-blur-xl">
	<div class="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
		<!-- Logo -->
		<a href="/" class="flex items-center gap-2.5">
			<span
				class="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-emerald-400 to-cyan-500 text-slate-950 shadow-lg shadow-emerald-500/20"
			>
				<svg viewBox="0 0 24 24" fill="currentColor" class="h-5 w-5">
					<path
						d="M9 18V5l12-2v13M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm12-2a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
						fill="none"
						stroke="currentColor"
						stroke-width="2"
						stroke-linecap="round"
						stroke-linejoin="round"
					/>
				</svg>
			</span>
			<span class="text-lg font-black tracking-tight text-slate-50">
				Music<span class="text-emerald-400">History</span>
			</span>
		</a>

		<!-- Navigation -->
		<nav class="flex items-center gap-1 sm:gap-2">
			<a
				href="/"
				class="rounded-lg px-3 py-2 text-sm font-medium transition-colors
					{isActive('/')
					? 'bg-slate-800/60 text-emerald-400'
					: 'text-slate-300 hover:bg-slate-800/40 hover:text-white'}"
			>
				Découvrir
			</a>

			{#if data.user}
				<a
					href="/favorites"
					class="flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors
						{isActive('/favorites')
						? 'bg-slate-800/60 text-emerald-400'
						: 'text-slate-300 hover:bg-slate-800/40 hover:text-white'}"
				>
					<svg viewBox="0 0 24 24" fill="currentColor" class="h-4 w-4 text-rose-400">
						<path
							d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z"
						/>
					</svg>
					<span class="hidden sm:inline">Favoris</span>
					{#if favCount > 0}
						<span
							class="rounded-full bg-emerald-500/20 px-1.5 py-0.5 text-[10px] font-bold text-emerald-400"
						>
							{favCount}
						</span>
					{/if}
				</a>

				<!-- utilisateur -->
				<div class="ml-1 flex items-center gap-2 border-l border-slate-800 pl-2 sm:ml-2 sm:pl-3">
					<a
						href="/profile"
						title="Mon profil"
						class="grid h-9 w-9 place-items-center rounded-full text-sm font-bold transition-all
							{isActive('/profile')
							? 'bg-emerald-500 text-slate-950'
							: 'bg-slate-800 text-slate-200 hover:bg-slate-700'}"
					>
						{userInitial}
					</a>
					<form method="POST" action="/logout" use:enhance>
						<button
							type="submit"
							title="Déconnexion"
							aria-label="Déconnexion"
							class="grid h-9 w-9 place-items-center rounded-lg text-slate-400 transition-colors hover:bg-rose-600/90 hover:text-white"
						>
							<svg
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor"
								stroke-width="2"
								stroke-linecap="round"
								stroke-linejoin="round"
								class="h-[18px] w-[18px]"
							>
								<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
								<polyline points="16 17 21 12 16 7" />
								<line x1="21" y1="12" x2="9" y2="12" />
							</svg>
						</button>
					</form>
				</div>
			{:else}
				<a
					href="/login"
					class="rounded-lg px-3 py-2 text-sm font-medium text-slate-300 transition-colors hover:text-white"
				>
					Connexion
				</a>
				<a
					href="/register"
					class="rounded-lg bg-emerald-500 px-4 py-2 text-sm font-semibold text-slate-950 transition-colors hover:bg-emerald-400"
				>
					Inscription
				</a>
			{/if}
		</nav>
	</div>
</header>

<div class="min-h-[calc(100vh-4rem)] bg-slate-950 text-slate-50">
	{@render children()}
</div>
