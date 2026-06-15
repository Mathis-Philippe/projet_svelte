<script lang="ts">
  interface Track {
    id: string;
    title: string;
    artist: string;
    album: string;
    image: string;
    preview_url: string;
  }

  let query = $state('');
  let tracks = $state<Track[]>([]);
  let loading = $state(false);

  async function handleSearch(event: SubmitEvent) {
    event.preventDefault();
    if (!query.trim()) return;

    loading = true;
    try {
      const response = await fetch(`/api/music?query=${encodeURIComponent(query)}`);
      if (response.ok) {
        tracks = await response.json();
      } else {
        console.error("Erreur lors de la récupération des morceaux");
      }
    } catch (error) {
      console.error("Erreur réseau :", error);
    } finally {
      loading = false;
    }
  }
</script>

<div class="min-h-screen bg-gray-900 text-white font-sans">
  <header class="max-w-6xl mx-auto pt-16 pb-12 px-4 text-center">
    <h1 class="text-4xl md:text-6xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400">
      L'Histoire de la Musique
    </h1>
    <p class="mt-4 text-lg text-gray-400 max-w-xl mx-auto">
      Explorez les origines, découvrez les instruments cachés et lisez les anecdotes secrètes derrière vos morceaux préférés (Propulsé par Svelte).
    </p>

    <form onsubmit={handleSearch} class="mt-10 max-w-2xl mx-auto flex gap-3 px-4">
      <input
        type="text"
        placeholder="Rechercher un morceau, un artiste, une époque..."
        bind:value={query}
        class="w-full rounded-xl bg-gray-800 border border-gray-700 p-4 pl-6 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
      />
      <button
        type="submit"
        disabled={loading}
        class="bg-purple-600 hover:bg-purple-500 text-white font-semibold px-6 rounded-xl transition-colors disabled:opacity-50"
      >
        {loading ? 'Recherche...' : 'Chercher'}
      </button>
    </form>
  </header>

  <main class="max-w-6xl mx-auto px-4 pb-24">
    {#if tracks.length > 0}
      <div>
        <h2 class="text-2xl font-bold mb-6 text-gray-300">Résultats de la recherche</h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {#each tracks as track}
            <div class="bg-gray-800 rounded-2xl overflow-hidden border border-gray-700/50 hover:border-purple-500/50 transition-all duration-300 group flex flex-col h-full shadow-lg">
              
              <div class="relative aspect-square overflow-hidden bg-gray-700">
                {#if track.image}
                  <img 
                    src={track.image} 
                    alt={track.title}
                    class="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                  />
                {/if}
              </div>

              <div class="p-5 flex flex-col flex-grow justify-between">
                <div>
                  <h3 class="font-bold text-lg leading-snug line-clamp-1 group-hover:text-purple-400 transition-colors">
                    {track.title}
                  </h3>
                  <p class="text-gray-400 text-sm mt-1 font-medium">{track.artist}</p>
                  <p class="text-gray-500 text-xs mt-2 italic line-clamp-1">Album : {track.album}</p>
                </div>

                <div class="mt-5">
                  <a 
                    href="/track/{track.id}?title={encodeURIComponent(track.title)}&artist={encodeURIComponent(track.artist)}&image={encodeURIComponent(track.image)}&album={encodeURIComponent(track.album)}"
                    class="block w-full text-center bg-gray-700 hover:bg-purple-600 text-white text-sm font-semibold py-2.5 px-4 rounded-xl transition-colors"
                  >
                    Découvrir l'histoire
                  </a>
                </div>
              </div>

            </div>
          {/each}
        </div>
      </div>
    {:else if !loading}
      <div class="text-center py-12 text-gray-500">
        Tapez une recherche pour afficher des morceaux de légende.
      </div>
    {/if}
  </main>
</div>