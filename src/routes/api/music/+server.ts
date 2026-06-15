import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = async ({ url }) => {
  const query = url.searchParams.get('query');

  if (!query) {
    return json({ error: "Le paramètre 'query' est requis" }, { status: 400 });
  }

  try {
    const deezerResponse = await fetch(
      `https://api.deezer.com/search?q=${encodeURIComponent(query)}&limit=10`
    );

    if (!deezerResponse.ok) {
      return json({ error: "Erreur Deezer" }, { status: deezerResponse.status });
    }

    const data = await deezerResponse.json();

    const tracks = data.data.map((track: any) => ({
      id: track.id.toString(),
      title: track.title,
      artist: track.artist.name,
      album: track.album.title,
      image: track.album.cover_medium || track.album.cover_big,
      preview_url: track.preview,
    }));

    return json(tracks);
  } catch (error: any) {
    return json({ error: error.message }, { status: 500 });
  }
};