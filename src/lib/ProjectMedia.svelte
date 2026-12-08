<script lang="ts">
  import { asset } from '$app/paths';
  import type { Media } from '#lib/projects';

  let { items }: { items: Media[] } = $props();

  // Paths in projects.ts are relative to static/, e.g. 'media/guessc/round.png'.
  const url = (src: string) => asset(`/${src.replace(/^\/+/, '')}` as `/${string}`);

  // Looping clips play on their own like a GIF, unless the visitor prefers reduced motion.
  const reduceMotion =
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
</script>

<section class="gallery" aria-label="Media">
  {#each items as m, i}
    <figure class:wide={i === 0 && items.length !== 2}>
      {#if m.type === 'image'}
        <a href={url(m.src)} title="Open full size">
          <img src={url(m.src)} alt={m.alt} loading={i === 0 ? 'eager' : 'lazy'} decoding="async" />
        </a>
      {:else if m.type === 'video'}
        {#if m.loop && !reduceMotion}
          <video src={url(m.src)} poster={m.poster ? url(m.poster) : undefined} autoplay muted loop playsinline preload="metadata"></video>
        {:else}
          <video src={url(m.src)} poster={m.poster ? url(m.poster) : undefined} controls playsinline preload="metadata"></video>
        {/if}
      {:else}
        <div class="embed">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${m.id}`}
            title={m.title}
            loading="lazy"
            allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen"
            referrerpolicy="strict-origin-when-cross-origin"
          ></iframe>
        </div>
      {/if}
      {#if m.caption}<figcaption>{m.caption}</figcaption>{/if}
    </figure>
  {/each}
</section>

<style>
  .gallery {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(min(100%, 18rem), 1fr));
    gap: 1.25rem;
    margin: 0;
  }
  figure { margin: 0; }
  .wide { grid-column: 1 / -1; }
  img, video, .embed {
    display: block; width: 100%; border-radius: 10px;
    border: 1px solid var(--line); background: var(--surface);
  }
  /* contain, not cover: show the whole picture (screenshots and renders shouldn't be cropped) */
  img, video { height: auto; aspect-ratio: 16 / 10; object-fit: contain; }
  .wide img, .wide video { aspect-ratio: auto; max-height: 34rem; object-fit: contain; }
  a { display: block; }
  a:focus-visible img { outline: 3px solid var(--signal); outline-offset: 3px; }
  .embed { aspect-ratio: 16 / 9; overflow: hidden; }
  iframe { width: 100%; height: 100%; border: 0; }
  figcaption { color: var(--muted); font-size: 0.95rem; margin-top: 0.5rem; }
</style>
