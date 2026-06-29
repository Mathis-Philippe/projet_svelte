<script lang="ts">
	import { page } from '$app/state';
</script>

<svelte:head><title>Erreur {page.status} — MusicHistory</title></svelte:head>

<div
	class="flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center bg-slate-950 px-4 text-center text-slate-50"
>
	<p class="text-6xl font-black text-emerald-400">{page.status}</p>
	<h1 class="mt-4 text-xl font-bold">
		{page.error?.message ?? "Une erreur s'est produite."}
	</h1>
	<p class="mt-2 max-w-md text-sm text-slate-400">
		{#if page.status === 404}
			La page ou le morceau que tu cherches n'existe pas.
		{:else}
			Réessaie dans un instant, le service est peut-être momentanément indisponible.
		{/if}
	</p>
	<a
		href="/"
		class="mt-6 rounded-full bg-emerald-500 px-6 py-2 text-sm font-semibold text-slate-950 transition-colors hover:bg-emerald-400"
	>
		Retour à l'accueil
	</a>
</div>
