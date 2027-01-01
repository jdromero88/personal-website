<script lang="ts">
	import SocialMedia from '#lib/components/SocialMedia.svelte';

	const startYear = 2020;
	const currentYear = new Date().getFullYear();
</script>

<footer>
	<div class="footer-content">
		<SocialMedia />
		<p>
			© <span class="current-year">{startYear}&mdash;{currentYear}</span>
			<a href="https://jdromero88.github.io/personal-website/">José Romero</a>. Developed with
			<a href="https://svelte.dev/" aria-describedby="new-win-desc" target="_blank"
				>Svelte<i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true" role="img"></i>
			</a>, and
			<i class="far fa-heart"></i>
		</p>
	</div>
	<p hidden id="new-win-desc">Link opens in new window.</p>
</footer>

<style>
	footer {
		background: var(--green);
		border-top: 2px solid var(--lemon-lime);
	}

	.footer-content {
		display: flex;
		flex-direction: column;
		gap: 1rem;
		padding-block: 2rem;
	}

	p {
		padding-inline: 1rem;
		margin-inline: auto;
	}
	@media (min-width: 1440px) {
		.footer-content {
			max-width: 60dvw;
			margin-inline: auto;
		}
	}
</style>
