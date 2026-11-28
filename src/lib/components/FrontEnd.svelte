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
  article > ul {
    list-style-type: circle;
  }
	.cards {
		display: grid;
		grid-template-columns: 1fr;
		gap: 2rem;
		margin-block: 1rem;
	}

	@media (min-width: 640px) {
		.cards {
			grid-template-columns: repeat(3, 1fr);
		}
	}
</style>
