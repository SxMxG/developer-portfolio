<script lang="ts">
  import { resolve } from '$app/paths';
  let { data } = $props();
  const p = $derived(data.project);
</script>

<svelte:head><title>{p.title} | Andrew Placencia</title></svelte:head>

<a class="back" href={resolve('/#projects')}>All projects</a>
<h1>{p.title}</h1>
<p class="lead">{p.blurb}</p>

<dl class="facts">
  <dt>Status</dt><dd>{p.status}</dd>
  <dt>Role</dt><dd>{p.role}</dd>
  <dt>Stack</dt><dd>{p.stack.join(', ')}</dd>
</dl>

<h2>What I built</h2>
<ul>{#each p.highlights as h}<li>{h}</li>{/each}</ul>

{#if p.links.length}
  <p class="links">
    {#each p.links as l, i}
      <a class="btn" class:primary={i === 0} href={l.href} rel="noopener">{l.label} <span aria-hidden="true">&#8599;</span></a>
    {/each}
  </p>
{/if}

<style>
  h1 { font-size: clamp(2rem, 5vw, 3rem); color: var(--teal-deep); margin-top: 1rem; }
  h2 { font-size: 1.3rem; margin: 2.5rem 0 0.75rem; }
  .lead { font-size: 1.25rem; max-width: 40rem; }
  .facts { display: grid; grid-template-columns: 6rem 1fr; gap: 0.4rem 1rem; border-block: 1px solid var(--line); padding: 1rem 0; }
  dt { font: 650 1rem var(--display); }
  dd { margin: 0; }
  ul { max-width: 42rem; padding-left: 1.2rem; }
  li { margin-bottom: 0.6rem; }
  .back { font-family: var(--display); }
  .links { display: flex; flex-wrap: wrap; gap: 0.75rem; margin-top: 2rem; }
  .btn {
    font: 600 0.95rem var(--display); text-decoration: none; padding: 0.5rem 1rem;
    border: 1.5px solid var(--teal); border-radius: 99px; color: var(--teal);
    transition: background 0.15s, color 0.15s;
  }
  .btn:hover { background: var(--surface); }
  .btn.primary { background: var(--teal); color: var(--paper); }
  .btn.primary:hover { background: var(--teal-deep); color: var(--paper); }
</style>
