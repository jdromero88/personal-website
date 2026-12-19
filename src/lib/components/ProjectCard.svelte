<script lang="ts">
  import type { Project } from '#lib/types.ts';

  let { project }: { project: Project } = $props();
</script>

<article class="card">
  <h3><a href={project.link} target="_blank" rel="noopener">{project.title}</a></h3>
  <!-- eslint-disable-next-line svelte/no-at-html-tags -->
  <p>{@html project.description}</p>

  {#if project.embed}
    <iframe
      src={project.embed.src}
      title={project.embed.title}
      width="100%"
      height={project.embed.height ?? 420}
      loading="lazy"
      style="border:0"
    ></iframe>
  {:else if project.image}
    <img src={project.image.src} alt={project.image.alt} />
  {/if}

  <ul class="tags">
    {#each project.technologies as tech (tech)}
      <li>{tech}</li>
    {/each}
  </ul>
</article>
