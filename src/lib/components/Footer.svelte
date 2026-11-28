<script lang="ts">
	const currentYear = new Date().getFullYear();
</script>

<footer>
	<div class="footer-content">
		<ul class="social-media">
			<li>
				<i class="fa-brands fa-github"></i> <a href="https://github.com/jdromero88"> Github</a>
			</li>
			<li>
				<i class="fa-brands fa-linkedin"></i>
				<a href="https://www.linkedin.com/in/josedromero"> Linkedin</a>
			</li>
			<li>
				<i class="fa-brands fa-square-bluesky"></i>
				<a href="https://bsky.app/profile/jodarove.bsky.social"> Bluesky</a>
			</li>
			<li>
				<i class="fa-solid fa-square-envelope"></i>
				<a href="mailto:jodarove8802@gmail.com"> Email me</a>
			</li>
		</ul>
		<p>
			<a href="https://jdromero88.github.io/personal-website/">José Romero</a> ©
			<span class="current-year">{currentYear}.</span>
			Developed with <a href="https://svelte.dev/" target="_blank">Svelte</a>, and
			<i class="far fa-heart"></i>
		</p>
	</div>
</footer>

<style>
	footer {
		/* display: flex;
		flex-direction: column;
		gap: 1rem; */
		background: var(--green);
		border-top: 2px solid var(--greenish);
	}

  .footer-content {
		display: flex;
		flex-direction: column;
		gap: 1rem;
    padding-block: 2rem;
  }

	ul {
		li {
			list-style-type: none;
		}
	}

	p {
		padding-inline: 1rem;
		margin-inline: auto;
	}

	@media (min-width: 640px) {
		ul {
			display: flex;
			flex-direction: row;
			justify-content: space-evenly;
		}
	}

	@media (min-width: 1440px) {
		.footer-content {
			max-width: 60dvw;
			margin-inline: auto;
		}
	}
</style>
