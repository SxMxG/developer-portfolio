<script lang="ts">
  import { onMount } from 'svelte';
  import { asset } from '$app/paths';

  let { file, title }: { file: string; title: string } = $props();
  let ready = $state(false);
  let failed = $state(false);

  onMount(async () => {
    // Browser only, loaded lazily. The Draco decoder (for compressed models) is
    // served from static/draco/ so the site doesn't depend on Google's CDN.
    // model-viewer reads this global each time a viewer is created, so set it before importing.
    const w = window as unknown as { ModelViewerElement?: Record<string, unknown> };
    w.ModelViewerElement = { ...w.ModelViewerElement, dracoDecoderLocation: new URL(asset('/draco/'), location.href).href };
    await import('@google/model-viewer');
    ready = true;
  });
</script>

<div class="stage">
  {#if failed}
    <p class="missing">Add <code>{file}</code> to <code>static/models/</code> to show this model.</p>
  {:else if ready}
    <model-viewer
      src={asset(`/models/${file}`)}
      alt={title}
      camera-controls
      auto-rotate
      shadow-intensity="0.6"
      loading="lazy"
      onerror={() => (failed = true)}
    ></model-viewer>
  {:else}
    <p class="missing">Loading model…</p>
  {/if}
</div>

<style>
  .stage {
    aspect-ratio: 4 / 3;
    border: 1px solid var(--line);
    border-radius: 6px;
    background: radial-gradient(circle at 50% 40%, var(--surface), var(--paper));
    display: grid;
    place-items: center;
    overflow: hidden;
  }
  model-viewer { width: 100%; height: 100%; --poster-color: transparent; }
  .missing { color: var(--muted); padding: 1rem; text-align: center; }
</style>
