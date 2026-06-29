<script lang="ts">
	interface Props {
		current: number;
		totalPages: number;
		query: string;
	}

	let { current, totalPages, query }: Props = $props();

	function href(page: number): string {
		const parts: string[] = [];
		if (query) parts.push(`q=${encodeURIComponent(query)}`);
		if (page > 1) parts.push(`page=${page}`);
		return parts.length ? `/?${parts.join('&')}` : '/';
	}

	const items = $derived.by<(number | 'gap')[]>(() => {
		if (totalPages <= 1) return [1];
		const delta = 1;
		const result: (number | 'gap')[] = [1];
		const start = Math.max(2, current - delta);
		const end = Math.min(totalPages - 1, current + delta);

		if (start > 2) result.push('gap');
		for (let i = start; i <= end; i++) result.push(i);
		if (end < totalPages - 1) result.push('gap');
		result.push(totalPages);
		return result;
	});

	const baseBtn =
		'inline-flex h-9 min-w-9 items-center justify-center rounded-lg px-3 text-sm font-medium transition-colors';
</script>

{#if totalPages > 1}
	<nav class="mt-12 flex items-center justify-center gap-1.5" aria-label="Pagination">
		<a
			href={href(Math.max(1, current - 1))}
			aria-label="Page précédente"
			class="{baseBtn} border border-slate-800 text-slate-300 hover:border-emerald-500/40 hover:text-emerald-400
				{current === 1 ? 'pointer-events-none opacity-40' : ''}"
			aria-disabled={current === 1}
		>
			‹
		</a>

		{#each items as item, i (item === 'gap' ? `gap-${i}` : item)}
			{#if item === 'gap'}
				<span class="px-1.5 text-slate-600">…</span>
			{:else if item === current}
				<span class="{baseBtn} bg-emerald-500 text-slate-950" aria-current="page">{item}</span>
			{:else}
				<a
					href={href(item)}
					class="{baseBtn} border border-slate-800 text-slate-300 hover:border-emerald-500/40 hover:text-emerald-400"
				>
					{item}
				</a>
			{/if}
		{/each}

		<a
			href={href(Math.min(totalPages, current + 1))}
			aria-label="Page suivante"
			class="{baseBtn} border border-slate-800 text-slate-300 hover:border-emerald-500/40 hover:text-emerald-400
				{current === totalPages ? 'pointer-events-none opacity-40' : ''}"
			aria-disabled={current === totalPages}
		>
			›
		</a>
	</nav>
{/if}
