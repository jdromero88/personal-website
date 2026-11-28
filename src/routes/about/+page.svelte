<script lang="ts">
	import CurrentLocation from "#lib/components/CurrentLocation.svelte";

</script>

<main>
	<div class="about">
		<h1>José Romero</h1>
		<p>
			I was born and raised in San Ignacio Guazú, Misiones, Paraguay, in the heart of South America.
			I developed a passion early on for computers and everything about them. This is what led me to
			study Computer Engineering at the Universidad Católica.
		</p>
		<p>
			I moved to Washington DC in January of 2016. After years of rising through the ranks at
			Chipotle I decided to take the plunge and go back to what I loved. That is when I enrolled at
			Flatiron School to study Software Engineering. I finished the program in February 2020 and I
			am excited to put my new skills into action.
		</p>
		<p>
			In my free time I love to spend time with friends and family. I play basketball, soccer (or
			fútbol as its called everywhere else in the world), ping pong and video games.
		</p>
		<h2>Fun fact about me:</h2>
		<p>
			I was born in August 1988 under a <a
				class="link"
				href="https://en.wikipedia.org/wiki/Alfredo_Stroessner"
				target="_blank">dictatorship.</a
			> However, it only lasted 6 more months. By February 1989 the dictator had been overthrown.
		</p>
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
