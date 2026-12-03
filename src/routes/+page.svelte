<script lang="ts">
	import CurrentLocation from "#lib/components/CurrentLocation.svelte";
	import FrontEnd from "#lib/components/FrontEnd.svelte";

</script>

<main>
	<div class="about">
			<h1>José Romero</h1>
			<p>
				Full-Stack Web Developer with a passion for creating apps that solve problems and make
				people’s lives easier. <a
					class="link"
          aria-describedby="new-win-desc"
					target="_blank"
					rel="noopener noreferrer"
					href="https://www.csis.org/people/jose-romero">Featured Works <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"
     role="img"></i></a
				> @ CSIS
			</p>
			<p>
				Experienced in Svelte, Jekyll, 11ty, Ruby, Ruby on Rails, JavaScript, ReactJS, Redux with a
				background in Computer Engineering.
			</p>
			<p>
				Previous work experience as a Manager in the food service industry and as Computer
				Technician. I will also bring strong skills in team-building, employee training, customer
				service, team management, and creating working environments that encourage extraordinary
				results. Dependable, detail oriented, proficient multitasker and always willing to take on
				any task and learn something new.
			</p>
			<p>Conversational fluency in Spanish and Guarani.</p>
	</div>
	<figure class="portrait-img">
		<img src="/assets/JRomero.jpg" alt="José Romero portrait" />
		<figcaption>José Romero</figcaption>
	</figure>
</main>
<aside>
  <CurrentLocation />
</aside>
<FrontEnd />
<p hidden id="new-win-desc">Link opens in new window.</p>
<style>
	main {
		margin-top: 2rem;
		display: flex;
		flex-direction: column;
	}

	aside {
		display: flex;
		gap: 1rem;
		flex-direction: column;
		margin-top: 1rem;
		margin-inline: start;
	}

	a {
		color: var(--link);
	}

	.portrait-img {
		order: 0;
		flex-basis: auto;
		max-width: 350px;
	}



	@media (min-width: 640px) {
		main {
			flex-direction: row-reverse;
			gap: 1rem;
			align-items: flex-start;
		}

		.portrait-img {
			flex: 0 0 350px;
		}

		.about {
			min-width: 0;
		}
	}
</style>
