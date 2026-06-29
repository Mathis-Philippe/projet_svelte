import type { Track } from '$lib/types';

export type FavoriteTrack = Pick<Track, 'id' | 'title' | 'artist' | 'cover'>;

class FavoritesStore {
	items = $state<FavoriteTrack[]>([]);

	hydrate(list: FavoriteTrack[]) {
		this.items = list;
	}

	has(id: number): boolean {
		return this.items.some((t) => t.id === id);
	}

	async toggle(track: FavoriteTrack): Promise<void> {
		const wasFavorite = this.has(track.id);
		const snapshot = this.items;

		this.items = wasFavorite ? this.items.filter((t) => t.id !== track.id) : [track, ...this.items];

		try {
			const res = wasFavorite
				? await fetch(`/api/favorites?id=${track.id}`, { method: 'DELETE' })
				: await fetch('/api/favorites', {
						method: 'POST',
						headers: { 'Content-Type': 'application/json' },
						body: JSON.stringify(track)
					});

			if (!res.ok) {
				const body = (await res.json().catch(() => ({}))) as { error?: string };
				throw new Error(body.error ?? `Erreur ${res.status}`);
			}
		} catch (err) {
			this.items = snapshot; // rollback
			throw err instanceof Error ? err : new Error('Erreur réseau');
		}
	}

	clear() {
		this.items = [];
	}
}

export const favorites = new FavoritesStore();
