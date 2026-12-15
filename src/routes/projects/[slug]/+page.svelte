<script lang="ts">
  import { resolve } from '$app/paths';
  import ProjectMedia from '#lib/ProjectMedia.svelte';
  import MnistDemo from "#lib/MnistDemo.svelte"
  let { data } = $props();
  const p = $derived(data.project);
  // Give each optional panel the next fold number, so names never repeat.
  const folds = $derived.by(() => {
    let n = 2;
    return {
      demo:  p.demo === 'mnist' ? `fold-${n++}` : '',
      media: p.media?.length    ? `fold-${n++}` : '',
      built: `fold-${n++}`,
    };
  });
</script>

<svelte:head><title>{p.title} | Andrew Placencia</title></svelte:head>

<a class="back" href={resolve('/#projects')}>All projects</a>

<!--
  Sketchbook sheet, built from folded panels. Opening a project: the clicked row becomes
  the top panel, then each panel below swings down from the one above it, like unfolding
  a folded letter (animations are at the end of app.css). After that, the text "writes in";
  --i sets each piece's place in that order.
-->
<article class="sheet">
  <section
    class="panel"
    style:view-transition-name={`project-${p.slug}`}
    style:view-transition-class="project-card"
  >
    <div class="title">
      <h1
        style:view-transition-name={`project-title-${p.slug}`}
        style:view-transition-class="project-title"
      >{p.title}</h1>
      <svg class="scribble" viewBox="0 0 300 14" preserveAspectRatio="none" aria-hidden="true">
        <path d="M3 9 C 50 3, 95 12, 150 7 S 250 3, 297 8" />
      </svg>
    </div>
    <p class="lead write" style="--i: 0">{p.blurb}</p>
  </section>

  <section class="panel" style:view-transition-name="fold-1" style:view-transition-class="fold">
    <dl class="facts">
      <dt class="write" style="--i: 1">Status</dt><dd class="write" style="--i: 1">{p.status}</dd>
      <dt class="write" style="--i: 2">Role</dt><dd class="write" style="--i: 2">{p.role}</dd>
      <dt class="write" style="--i: 3">Stack</dt><dd class="write" style="--i: 3">{p.stack.join(', ')}</dd>
    </dl>
  </section>
  {#if p.demo === 'mnist'}
    <section class="panel" style:view-transition-name={folds.demo} style:view-transition-class="fold">
      <MnistDemo />
    </section>
  {/if}
  {#if p.media?.length}
    <section class="panel" style:view-transition-name={folds.media} style:view-transition-class="fold">
      <div class="write-fade" style="--i: 4"><ProjectMedia items={p.media} /></div>
    </section>
  {/if}
  <section
    class="panel"
    style:view-transition-name={folds.built}
    style:view-transition-class="fold"
  >
    <h2 class="write" style="--i: 5">What I built</h2>
    <ul>
      {#each p.highlights as h, k}<li class="write" style="--i: {6 + k}">{h}</li>{/each}
    </ul>

    {#if p.links.length}
      <p class="links write-fade" style="--i: {6 + p.highlights.length}">
        {#each p.links as l, i}
          <a class="btn" class:primary={i === 0} href={l.href} rel="noopener">{l.label} <span aria-hidden="true">&#8599;</span></a>
        {/each}
      </p>
    {/if}
  </section>

</article>

<style>
  /* ---------- The sheet: a stack of folded panels ---------- */
  .sheet { margin-top: 1rem; filter: drop-shadow(0 14px 22px rgba(4, 26, 32, 0.18)); }
  .panel {
    padding: 1.4rem clamp(1.25rem, 4vw, 2.75rem);
    background-color: var(--sheet);
    /* graph paper: fine 20px grid with a heavier line every 100px, plus a soft
       shadow along the top crease of every panel after the first */
    background-image:
      linear-gradient(var(--crease), transparent 16px),
      linear-gradient(var(--grid-major) 1px, transparent 1px),
      linear-gradient(90deg, var(--grid-major) 1px, transparent 1px),
      linear-gradient(var(--grid) 1px, transparent 1px),
      linear-gradient(90deg, var(--grid) 1px, transparent 1px);
    background-size: 100% 100%, 100px 100px, 100px 100px, 20px 20px, 20px 20px;
    background-position: 0 0, -1px -1px, -1px -1px, -1px -1px, -1px -1px;
    border-inline: 1px solid var(--line);
    border-top: 1px solid var(--line);
  }
  .panel:first-child {
    --crease: transparent;
    border-radius: 8px 8px 0 0;
    padding-top: clamp(1.5rem, 4vw, 2.5rem);
  }
  .panel:last-child {
    border-bottom: 1px solid var(--line);
    border-radius: 0 0 10px 10px;
    padding-bottom: clamp(1.5rem, 4vw, 2.5rem);
  }
  .panel { --crease: rgba(4, 26, 32, 0.06); }
  @media (prefers-color-scheme: dark) { .panel { --crease: rgba(0, 0, 0, 0.28); } }

  /* ---------- Handwritten headings ---------- */
  .title { position: relative; width: fit-content; max-width: 100%; padding-bottom: 0.9rem; }
  h1 {
    font: 700 clamp(2.6rem, 6.5vw, 4rem) / 1 var(--hand);
    color: var(--teal-deep);
    letter-spacing: 0;
    margin: 0;
    width: fit-content;
  }
  /* absolutely positioned so the underline is exactly as wide as the title */
  .scribble { position: absolute; left: 0; right: 0; bottom: 0; width: 100%; height: 0.8rem; overflow: visible; }
  .scribble path {
    fill: none; stroke: var(--signal); stroke-width: 3; stroke-linecap: round;
    vector-effect: non-scaling-stroke;
  }
  h2 { font: 700 2rem / 1.1 var(--hand); letter-spacing: 0; margin: 0 0 0.75rem; color: var(--teal-deep); }
  .lead { font-size: 1.25rem; max-width: 40rem; margin: 1.25rem 0 0; }
  .facts {
    display: grid; grid-template-columns: 6rem 1fr; gap: 0.35rem 1rem; align-items: baseline;
    margin: 0;
  }
  dt { font: 700 1.35rem / 1.2 var(--hand); color: var(--teal); }
  dd { margin: 0; }
  ul { max-width: 42rem; padding-left: 1.2rem; margin: 0; }
  li { margin-bottom: 0.6rem; }
  li::marker { color: var(--teal); }
  .back { font-family: var(--display); }

  .links { display: flex; flex-wrap: wrap; gap: 0.75rem; margin: 1.5rem 0 0; }
  .btn {
    font: 600 0.95rem var(--display); text-decoration: none; padding: 0.5rem 1rem;
    border: 1.5px solid var(--teal); border-radius: 99px; color: var(--teal);
    transition: background 0.15s, color 0.15s;
  }
  .btn:hover { background: var(--paper); }
  .btn.primary { background: var(--teal); color: var(--paper); }
  .btn.primary:hover { background: var(--teal-deep); color: var(--paper); }

  /* ---------- Write-in animation ----------
     Starts once the sheet has mostly unfolded (0.4s), then each piece is revealed
     left to right in about a third of a second, 60ms after the one before. */
  @media (prefers-reduced-motion: no-preference) {
    .write {
      animation: write-in 0.32s cubic-bezier(0.3, 0.6, 0.4, 1) both;
      animation-delay: calc(0.5s + var(--i) * 60ms);
    }
    .write-fade {
      animation: fade-in 0.35s ease-out both;
      animation-delay: calc(0.5s + var(--i) * 60ms);
    }
    /* the underline is "drawn" by wiping it in from the left */
    .scribble {
      animation: draw 0.45s 0.35s cubic-bezier(0.5, 0, 0.3, 1) both;
    }
  }
  /* The negative insets leave room for list bullets (left) and handwriting tails (top/bottom). */
  @keyframes write-in {
    from { clip-path: inset(-0.3em 100% -0.3em -1.5rem); opacity: 0.4; }
    to { clip-path: inset(-0.3em -0.5rem -0.3em -1.5rem); opacity: 1; }
  }
  @keyframes fade-in { from { opacity: 0; transform: translateY(4px); } }
  @keyframes draw {
    from { clip-path: inset(-50% 100% -50% 0); }
    to { clip-path: inset(-50% -2% -50% 0); }
  }
</style>
