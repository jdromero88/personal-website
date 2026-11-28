<script lang="ts">
	import CurrentLocation from "#lib/components/CurrentLocation.svelte";

</script>

<main>
	<div class="about">

			<h1>José Romero</h1>
			<p>
				Full-Stack Web Developer with a passion for creating apps that solve problems and make
				people’s lives easier. <a
					class="link"
					target="_blank"
					rel="noopener noreferrer"
					href="https://www.csis.org/people/jose-romero">Featured Works</a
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
<section class="cards">
	<article>
		<h2>Languages</h2>
		<ul>
			<li>JavaScript</li>
			<li>HTML</li>
			<li>CSS</li>
			<li>PHP</li>
			<li>Ruby</li>
			<li>SQL</li>
		</ul>
	</article>
	<article>
		<h2>Frameworks</h2>
		<ul>
			<li>Svelte</li>
			<li>Vue</li>
			<li>React</li>
		</ul>
	</article>
	<article>
		<h2>Tools</h2>
		<ul>
			<li>VS Code</li>
			<li>Git</li>
			<li>DBeaver</li>
			<li>Linux</li>
		</ul>
	</article>
</section>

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
		color: var(--green);
	}

	.portrait-img {
		order: 0;
		flex-basis: auto;
		max-width: 350px;
	}

	.cards {
		display: grid;
		grid-template-columns: 1fr;
		gap: 2rem;
		margin-block: 1rem;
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

		.cards {
			grid-template-columns: repeat(3, 1fr);
		}
	}
</style>
