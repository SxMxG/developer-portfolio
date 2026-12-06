<script lang="ts">
  import '../app.css';
  import '@fontsource-variable/bricolage-grotesque';
  import '@fontsource-variable/source-serif-4';
  import { asset, resolve } from '$app/paths';

  let { children } = $props();
</script>

<a class="skip" href="#main">Skip to content</a>
<header>
  <a class="brand" href={resolve('/')}>Andrew Placencia</a>
  <nav aria-label="Main">
    <a href={resolve('/#projects')}>Projects</a>
    <a href={resolve('/lab')}>3D lab</a>
    <a href={asset('/resume.pdf')}>Resume</a>
  </nav>
</header>

<main id="main">{@render children()}</main>

<footer>
  <a href="mailto:aplacenc@usc.edu">aplacenc@usc.edu</a>
  <a href="https://www.linkedin.com/in/andrew-placencia-17452b293">LinkedIn</a>
  <a href="https://github.com/SxMxG">GitHub</a>
</footer>

<style>
  header, footer, main { width: min(100% - 2.5rem, 62rem); margin-inline: auto; }
  header { display: flex; justify-content: space-between; align-items: baseline; padding: 1.5rem 0; }
  .brand { font: 700 1.1rem var(--display); color: var(--ink); text-decoration: none; }
  nav { display: flex; gap: 1.5rem; font-family: var(--display); }
  nav a { text-decoration: none; }
  nav a:hover { text-decoration: underline; }
  footer { display: flex; gap: 1.5rem; flex-wrap: wrap; padding: 2.5rem 0 3rem; border-top: 1px solid var(--line); margin-top: 4rem; }
  .brand, nav a { white-space: nowrap; }
  @media (max-width: 30rem) {
    header { flex-direction: column; gap: 0.5rem; padding: 1.25rem 0; }
    nav { gap: 1.25rem; }
  }
  .skip { position: absolute; left: -999px; }
  .skip:focus { left: 1rem; top: 1rem; background: var(--paper); padding: 0.5rem 0.75rem; z-index: 10; }
</style>
