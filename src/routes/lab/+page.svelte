<script lang="ts">
  import ModelStage from '#lib/ModelStage.svelte';
  import { models } from '#lib/projects';
</script>

<svelte:head><title>3D lab | Andrew Placencia</title></svelte:head>

<h1>3D lab</h1>
<p class="lead">Things I have modeled in SolidWorks. Drag a model to look around it.</p>

<div class="grid">
  {#each models as m}
    <figure>
      <ModelStage file={m.file} title={m.title} />
      <figcaption><strong>{m.title}</strong> {m.note}</figcaption>
    </figure>
  {/each}
</div>

<style>
  h1 { font-size: clamp(2rem, 5vw, 3rem); color: var(--teal-deep); margin-top: 2rem; }
  .lead { font-size: 1.2rem; }
  .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(18rem, 28rem)); gap: 2rem; margin-top: 2rem; }
  figure { margin: 0; }
  figcaption { margin-top: 0.6rem; color: var(--muted); }
  strong { font-family: var(--display); color: var(--ink); }
</style>
