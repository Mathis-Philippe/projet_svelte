// Types partagés pour les données de l'API de contenu (Deezer) et l'app.

/** Morceau au format léger, utilisé dans les listes et la recherche. */
export interface Track {
	id: number;
	title: string;
	artist: string;
	album: string;
	cover: string;
	preview: string;
}

/** Participant à un morceau (musicien / interprète). */
export interface Contributor {
	id: number;
	name: string;
	role: string;
	picture: string;
}

/** Vue détaillée et enrichie d'un morceau. */
export interface TrackDetail extends Track {
	artistId: number;
	artistPicture: string;
	albumCover: string;
	releaseDate: string;
	duration: number;
	bpm: number;
	genres: string[];
	label: string;
	contributors: Contributor[];
	/** Récit réel du morceau (Wikipédia FR), `null` si introuvable. */
	story: string | null;
}

/** Album d'un artiste (vue liste). */
export interface Album {
	id: number;
	title: string;
	cover: string;
	releaseDate: string;
	recordType: string;
	nbTracks: number;
}

/** Vue détaillée d'un artiste. */
export interface ArtistDetail {
	id: number;
	name: string;
	picture: string;
	nbAlbum: number;
	nbFan: number;
	bio: string | null;
}

/** Favori tel que persisté côté Supabase. */
export interface FavoriteRow {
	track_id: number;
	title: string;
	artist: string;
	cover: string;
	created_at?: string;
}

/** Profil utilisateur stocké dans la table `profiles`. */
export interface Profile {
	id: string;
	username: string | null;
	full_name: string | null;
	updated_at?: string | null;
}
