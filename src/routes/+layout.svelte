<script lang="ts">
  import '../app.css';
  import { supabase } from '$lib/supabase';
  import { onMount } from 'svelte';
  import type { User } from '@supabase/supabase-js';

  let { children } = $props();
  let user = $state<User | null>(null);

  onMount(() => {
    supabase.auth.getUser().then(({ data }) => {
      user = data.user;
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      user = session?.user ?? null;
    });

    return () => subscription.unsubscribe();
  });

  async function handleLogout() {
    await supabase.auth.signOut();
  }
</script>

<nav class="bg-gray-800 border-b border-gray-700 text-white p-4">
  <div class="max-w-6xl mx-auto flex justify-between items-center">
    <a href="/" class="text-xl font-bold tracking-wider text-purple-400 hover:text-purple-300 transition-colors">
      🎵 MusicHistory
    </a>
    <div class="flex items-center gap-4">
      {#if user}
        <span class="text-sm text-gray-400 hidden sm:inline">{user.email}</span>
        <button 
          onclick={handleLogout}
          class="bg-gray-700 hover:bg-red-600 text-sm font-semibold px-4 py-2 rounded-xl transition-colors"
        >
          Déconnexion
        </button>
      {:else}
        <a 
          href="/login" 
          class="bg-purple-600 hover:bg-purple-500 text-sm font-semibold px-4 py-2 rounded-xl transition-colors"
        >
          Se connecter
        </a>
      {/if}
    </div>
  </div>
</nav>

{@render children()}