<script lang="ts">
  import data from '#lib/data/projects.json';
  import type { Project } from '#lib/types.ts';
  import ProjectCard from './ProjectCard.svelte';

  const projects: Project[] = data;
</script>

<section>
  {#each projects as project (project.slug)}
    <ProjectCard {project} />
  {/each}
</section>
