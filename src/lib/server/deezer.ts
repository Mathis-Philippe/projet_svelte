import { error } from '@sveltejs/kit';
import type { Album, ArtistDetail, Track, TrackDetail } from '$lib/types';


interface DeezerTrackRaw {
	id: number;
	title: string;
	artist: { name: string };
	album: { title: string; cover_medium: string };
	preview: string;
}

interface DeezerListResponse {
	data?: DeezerTrackRaw[];
	total?: number;
	error?: { message: string };
}

interface DeezerContributorRaw {
	id: number;
	name: string;
	role: string;
	picture_small: string;
}

interface DeezerTrackSingleRaw {
	id: number;
	title: string;
	preview: string;
	duration: number;
	bpm: number;
	release_date: string;
	artist: { id: number; name: string; picture_medium: string };
	album: { id: number; title: string; cover_xl: string };
	contributors?: DeezerContributorRaw[];
	error?: { message: string };
}

interface DeezerAlbumRaw {
	label?: string;
	genres?: { data?: { name: string }[] };
	error?: { message: string };
}

interface DeezerArtistRaw {
	id: number;
	name: string;
	picture_xl?: string;
	picture_medium?: string;
	nb_album?: number;
	nb_fan?: number;
	error?: { message: string };
}

interface DeezerAlbumListItemRaw {
	id: number;
	title: string;
	cover_medium: string;
	release_date: string;
	record_type: string;
	nb_tracks: number;
}

// Nombre de morceaux par page
export const PER_PAGE = 15;

function mapTrack(raw: DeezerTrackRaw): Track {
	return {
		id: raw.id,
		title: raw.title,
		artist: raw.artist.name,
		album: raw.album.title,
		cover: raw.album.cover_medium,
		preview: raw.preview
	};
}

export async function fetchTracksPage(
	query: string,
	page = 1,
	perPage = PER_PAGE
): Promise<{ tracks: Track[]; total: number; totalPages: number }> {
	const q = query.trim();
	const index = Math.max(0, (page - 1) * perPage);
	const endpoint = q
		? `https://api.deezer.com/search?q=${encodeURIComponent(q)}&index=${index}&limit=${perPage}`
		: `https://api.deezer.com/chart/0/tracks?index=${index}&limit=${perPage}`;

	const response = await fetch(endpoint);
	if (!response.ok) {
		throw error(502, 'Service de musique indisponible. Réessaie dans un instant.');
	}

	const data = (await response.json()) as DeezerListResponse;
	if (data.error) {
		throw error(502, data.error.message);
	}

	const items = data.data ?? [];
	const total = q ? (data.total ?? items.length) : 100;
	const totalPages = Math.min(Math.max(1, Math.ceil(total / perPage)), 100);

	return { tracks: items.map(mapTrack), total, totalPages };
}

export async function fetchTrackDetail(id: string): Promise<TrackDetail> {
	const response = await fetch(`https://api.deezer.com/track/${id}`);
	if (!response.ok) {
		throw error(404, 'Morceau introuvable.');
	}

	const t = (await response.json()) as DeezerTrackSingleRaw;
	if (t.error) {
		throw error(404, 'Morceau introuvable.');
	}

	const [albumData, story] = await Promise.all([
		t.album?.id
			? fetch(`https://api.deezer.com/album/${t.album.id}`)
					.then((r) => (r.ok ? (r.json() as Promise<DeezerAlbumRaw>) : null))
					.catch(() => null)
			: Promise.resolve(null),
		fetchTrackStory(t.title, t.artist.name)
	]);

	const genres =
		albumData && !albumData.error ? (albumData.genres?.data?.map((g) => g.name) ?? []) : [];
	const label = albumData && !albumData.error ? (albumData.label ?? '') : '';

	return {
		id: t.id,
		title: t.title,
		artist: t.artist.name,
		artistId: t.artist.id,
		album: t.album.title,
		cover: t.album.cover_xl,
		preview: t.preview,
		artistPicture: t.artist.picture_medium,
		albumCover: t.album.cover_xl,
		releaseDate: t.release_date ?? '',
		duration: t.duration ?? 0,
		bpm: t.bpm ?? 0,
		genres,
		label,
		story,
		contributors:
			t.contributors?.map((c) => ({
				id: c.id,
				name: c.name,
				role: c.role,
				picture: c.picture_small
			})) ?? []
	};
}

function normalize(s: string): string {
	return (
		s
			.toLowerCase()
			.normalize('NFD')
			.replace(/[̀-ͯ]/g, '')
	);
}


async function searchWikiExtract(query: string, mustMatch: string): Promise<string | null> {
	try {
		const url =
			`https://fr.wikipedia.org/w/api.php?action=query&format=json&list=search&srlimit=3` +
			`&srsearch=${encodeURIComponent(query)}`;
		const res = await fetch(url);
		if (!res.ok) return null;
		const json = (await res.json()) as { query?: { search?: { title: string }[] } };
		const titles = json.query?.search?.map((s) => s.title) ?? [];
		const target = normalize(mustMatch);
		for (const title of titles) {
			if (!normalize(title).includes(target)) continue;
			const summary = await fetchWikiSummary(title);
			if (summary?.type === 'standard' && summary.extract) return summary.extract;
		}
		return null;
	} catch {
		return null;
	}
}


async function fetchTrackStory(title: string, artist: string): Promise<string | null> {
	const clean = title.replace(/\s*[([-].*$/, '').trim() || title;

	const direct = await fetchWikiSummary(`${clean} (chanson)`);
	if (direct?.type === 'standard' && direct.extract) return direct.extract;

	return searchWikiExtract(`${clean} ${artist} chanson`, clean);
}

async function fetchWikiSummary(
	title: string
): Promise<{ extract?: string; type?: string } | null> {
	try {
		const res = await fetch(
			`https://fr.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title)}`
		);
		if (!res.ok) return null;
		return (await res.json()) as { extract?: string; type?: string };
	} catch {
		return null;
	}
}


async function fetchArtistBio(name: string): Promise<string | null> {
	const direct = await fetchWikiSummary(name);
	if (direct?.type === 'standard' && direct.extract) return direct.extract;

	const suffixes = [
		'(groupe)',
		'(musicien)',
		'(chanteur)',
		'(chanteuse)',
		'(rappeur)',
		'(rappeuse)'
	];
	const candidates = await Promise.all(suffixes.map((s) => fetchWikiSummary(`${name} ${s}`)));
	for (const candidate of candidates) {
		if (candidate?.type === 'standard' && candidate.extract) return candidate.extract;
	}
	return null;
}

export async function fetchArtist(
	id: string
): Promise<{ artist: ArtistDetail; topTracks: Track[]; albums: Album[] }> {
	const response = await fetch(`https://api.deezer.com/artist/${id}`);
	if (!response.ok) {
		throw error(404, 'Artiste introuvable.');
	}
	const a = (await response.json()) as DeezerArtistRaw;
	if (a.error) {
		throw error(404, 'Artiste introuvable.');
	}

	const [topRes, albumsRes, bio] = await Promise.all([
		fetch(`https://api.deezer.com/artist/${id}/top?limit=10`),
		fetch(`https://api.deezer.com/artist/${id}/albums?limit=24`),
		fetchArtistBio(a.name)
	]);

	let topTracks: Track[] = [];
	if (topRes.ok) {
		const topJson = (await topRes.json()) as DeezerListResponse;
		topTracks = (topJson.data ?? []).map(mapTrack);
	}

	let albums: Album[] = [];
	if (albumsRes.ok) {
		const albumsJson = (await albumsRes.json()) as { data?: DeezerAlbumListItemRaw[] };
		albums = (albumsJson.data ?? [])
			// On exclut les singles : seuls les albums et EP sont conservés.
			.filter((al) => al.record_type === 'album' || al.record_type === 'ep')
			.map((al) => ({
				id: al.id,
				title: al.title,
				cover: al.cover_medium,
				releaseDate: al.release_date ?? '',
				recordType: al.record_type ?? '',
				nbTracks: al.nb_tracks ?? 0
			}))
			.sort((x, y) => (y.releaseDate ?? '').localeCompare(x.releaseDate ?? ''));
	}

	return {
		artist: {
			id: a.id,
			name: a.name,
			picture: a.picture_xl || a.picture_medium || '',
			nbAlbum: a.nb_album ?? 0,
			nbFan: a.nb_fan ?? 0,
			bio
		},
		topTracks,
		albums
	};
}
