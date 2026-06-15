<script lang="ts">
  import { supabase } from '$lib/supabase';
  import { goto } from '$app/navigation';

  let email = $state('');
  let password = $state('');
  let isSignUp = $state(false);
  let error = $state<string | null>(null);
  let message = $state<string | null>(null);
  let loading = $state(false);

  async function handleAuth(event: SubmitEvent) {
    event.preventDefault();
    error = null;
    message = null;
    loading = true;

    if (isSignUp) {
      // Inscription
      const { error: err } = await supabase.auth.signUp({ email, password });
      if (err) error = err.message;
      else message = "Inscription réussie ! Vérifie tes e-mails (ou connecte-toi directement si la confirmation est désactivée).";
    } else {
      // Connexion
      const { error: err } = await supabase.auth.signInWithPassword({ email, password });
      if (err) error = err.message;
      else {
        goto('/'); // Redirection vers l'accueil après connexion
      }
    }
    loading = false;
  }
</script>

<div class="flex min-h-screen items-center justify-center bg-gray-900 px-4 text-white">
  <div class="w-full max-w-md space-y-6 rounded-2xl bg-gray-800 p-8 shadow-xl border border-gray-700">
    <h2 class="text-center text-3xl font-extrabold tracking-tight text-indigo-400">
      {isSignUp ? 'Créer un compte' : 'Connexion'}
    </h2>
    <p class="text-center text-sm text-gray-400">
      Pour partager et modifier l'histoire de la musique
    </p>

    <form class="mt-8 space-y-4" onsubmit={handleAuth}>
      {#if error}
        <div class="rounded bg-red-500/10 p-3 text-sm text-red-400 border border-red-500/20">{error}</div>
      {/if}
      {#if message}
        <div class="rounded bg-green-500/10 p-3 text-sm text-green-400 border border-green-500/20">{message}</div>
      {/if}

      <div>
        <label class="text-sm font-medium text-gray-300" for="email">Adresse e-mail</label>
        <input
          id="email"
          type="email"
          required
          bind:value={email}
          class="mt-1 w-full rounded-lg bg-gray-700 p-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 border border-gray-600"
          placeholder="you@example.com"
        />
      </div>

      <div>
        <label class="text-sm font-medium text-gray-300" for="password">Mot de passe</label>
        <input
          id="password"
          type="password"
          required
          bind:value={password}
          class="mt-1 w-full rounded-lg bg-gray-700 p-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 border border-gray-600"
          placeholder="••••••••"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        class="w-full rounded-lg bg-indigo-600 p-3 font-semibold text-white transition hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 disabled:opacity-50 mt-4"
      >
        {loading ? 'Chargement...' : isSignUp ? "S'inscrire" : 'Se connecter'}
      </button>
    </form>

    <div class="text-center mt-4">
      <button
        onclick={() => isSignUp = !isSignUp}
        class="text-sm text-indigo-400 hover:underline focus:outline-none"
      >
        {isSignUp ? 'Déjà un compte ? Connecte-toi' : "Pas encore de compte ? Inscris-toi"}
      </button>
    </div>
  </div>
</div>