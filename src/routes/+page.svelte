<script lang="ts">
  import { resolve } from '$app/paths';
  import { pageTransition } from '#lib/transition.svelte';
  import { projects } from '#lib/projects';

  // The fourth item is an optional project slug; the entry then links to that project page.
  const experience: [string, string, string, string?][] = [
    ['Neurotech@USC', 'Project lead', 'EEG-driven music recommendation and a cursor-control BCI that placed Runner-Up at the California Neurotechnology Conference.', 'eeg-music'],
    ['CATT Lab, USC', 'Undergraduate research', 'A digital twin of a Crazyflie drone in Gazebo, controlled through ROS 2 and Python.', 'crazyflie-digital-twin'],
    ['Autonomous Networks Research Group', 'Undergraduate research', 'A 10-node k3s testbed and network bandwidth measurements.', 'k3s-testbed'],
    ['Formula Electric, USC', 'Electrical communications', 'CAN messaging between the battery management system and the dashboard.'],
    ['Boeing', 'Satellite communications intern', 'MATLAB models of satellite orbit, angle and bandwidth.']
  ];
  const skills = [
    ['Languages', 'Python, C++, Java, TypeScript, MATLAB, Verilog, GLSL'],
    ['Robotics and hardware', 'ROS 2, I2C, CAN bus, TCP/IP, Raspberry Pi, Arduino, ESP32'],
    ['Systems', 'Linux, Docker, Kubernetes (k3s), Ansible, Tailscale'],
    ['Signals and ML', 'EEG processing, HMM, OPTICS clustering, LDA decoding']
  ];
</script>

<svelte:head><title>Andrew Placencia</title></svelte:head>

<section class="hero">
  <div>
    <h1>I build things that sense, move and render.</h1>
    <p>
      I study computer science and computer engineering at USC. My work runs from
      brain-computer interfaces and drone firmware to GPU renderers and home-built clusters.
    </p>
  </div>
  <svg viewBox="0 0 220 220" role="img" aria-label="Circuit trace illustration" class="trace">
    <g fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
      <path d="M10 40h70l25 25h60" /><path d="M10 90h40l30 30h40l20-20h50" />
      <path d="M10 140h90l20 20h80" /><path d="M10 190h50l25-25" />
    </g>
    <g fill="var(--paper)" stroke="currentColor" stroke-width="3">
      <circle cx="165" cy="65" r="7" /><circle cx="210" cy="100" r="7" /><circle cx="200" cy="160" r="7" /><circle cx="85" cy="165" r="7" />
    </g>
    <circle cx="165" cy="65" r="3" fill="var(--signal)" />
  </svg>
</section>

<section id="projects">
  <h2>Projects</h2>
  <ul class="rows">
    {#each projects as p}
      <li>
        <a
          class="row"
          href={resolve('/projects/[slug]', { slug: p.slug })}
          style:view-transition-name={pageTransition.slug === p.slug ? `project-${p.slug}` : undefined}
          style:view-transition-class={pageTransition.slug === p.slug ? 'project-card' : undefined}
        >
          <span
            class="name"
            style:view-transition-name={pageTransition.slug === p.slug ? `project-title-${p.slug}` : undefined}
            style:view-transition-class={pageTransition.slug === p.slug ? 'project-title' : undefined}
          >{p.title}</span>
          <span class="blurb">{p.blurb}</span>
          <span class="meta">{p.stack.join(', ')}</span>
          <span class="chip" class:wip={p.status === 'In progress'}>{p.status}</span>
        </a>
      </li>
    {/each}
  </ul>
</section>

<section>
  <h2>Experience</h2>
  <dl class="pairs">
    {#each experience as [org, role, text, slug]}
      <dt>{org}<small>{role}</small></dt>
      <dd>
        {text}
        {#if slug}<a class="more" href={resolve('/projects/[slug]', { slug })}>See the project</a>{/if}
      </dd>
    {/each}
  </dl>
</section>

<section>
  <h2>Skills</h2>
  <dl class="pairs">
    {#each skills as [k, v]}
      <dt>{k}</dt>
      <dd>{v}</dd>
    {/each}
  </dl>
</section>

<style>
  section { margin-top: 4.5rem; }
  h2 { font-size: 1.5rem; margin-bottom: 1.25rem; }
  .hero { display: grid; grid-template-columns: 1fr minmax(0, 14rem); gap: 3rem; align-items: center; margin-top: 3rem; }
  h1 { font-size: clamp(2.4rem, 6vw, 4.2rem); color: var(--teal-deep); max-width: 14ch; }
  .hero p { max-width: 36rem; margin-top: 1.5rem; font-size: 1.2rem; }
  .trace { color: var(--teal); width: 100%; }
  .rows { list-style: none; margin: 0; padding: 0; border-top: 1px solid var(--line); }
  .rows li { border-bottom: 1px solid var(--line); }
  .row {
    display: grid; grid-template-columns: 1.1fr 1.6fr 1fr 6.5rem; gap: 1rem; align-items: baseline;
    padding: 1rem 0.25rem; color: inherit; text-decoration: none;
  }
  .row:hover { background: var(--surface); }
  .name { font: 650 1.1rem var(--display); color: var(--teal-deep); }
  .meta { color: var(--muted); font-size: 0.95rem; }
  .chip { justify-self: end; font: 600 0.8rem var(--display); border: 1px solid var(--teal); color: var(--teal); border-radius: 99px; padding: 0.1rem 0.65rem; }
  .chip.wip { border-color: var(--amber); color: var(--amber); }
  .pairs { display: grid; grid-template-columns: minmax(10rem, 15rem) 1fr; gap: 0.9rem 2rem; margin: 0; }
  dt { font: 650 1rem var(--display); }
  dt small { display: block; font: 400 0.9rem var(--body); color: var(--muted); }
  dd { margin: 0; }
  .more { display: inline-block; margin-left: 0.35rem; font: 600 0.9rem var(--display); white-space: nowrap; }
  .more::after { content: ' \2192'; }
  @media (max-width: 46rem) {
    .hero { grid-template-columns: 1fr; }
    .trace { max-width: 10rem; }
    .row { grid-template-columns: 1fr auto; }
    .chip { grid-column: 2; grid-row: 1; }
    .blurb, .meta { grid-column: 1 / -1; }
    .pairs { grid-template-columns: 1fr; gap: 0.2rem; }
    dd { margin-bottom: 0.9rem; }
  }
</style>
