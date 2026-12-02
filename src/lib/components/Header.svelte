<script lang="ts">
	import { resolve } from '$app/paths';
</script>

<header class="topbar">
	<div class="topbar-inner">
		<ul>
			<li>
				<a class="logo" href={resolve('/')} aria-label="Back home">
					<span class="icon">
						<i class="fas fa-terminal"></i>
					</span>
				</a>
			</li>
			<li><a href={resolve('/portfolio')}>Portfolio</a></li>
			<li><a href={resolve('/about')}>About</a></li>
		</ul>
		<!-- <a href={resolve('/')}>JODAROVE</a> -->
	</div>
</header>

<style>
	.topbar {
		background: var(--green);
		color: var(--gray);
		border-bottom: 2px solid var(--lemon-lime);
	}

	.topbar-inner {
		display: flex;
		flex-direction: column;
		gap: 1rem;
		margin-inline: auto;
		padding: 0.75rem 1rem;

		li a {
			font-family: 'Fira Code', monospace;
			font-size: 1.2rem;
		}
	}

	ul {
		list-style-type: none;
		display: flex;
		flex-direction: column;
		justify-content: center;
		gap: 1rem;
	}

	li a {
		color: var(--gray);
		text-decoration: none;
	}

	@media (min-width: 640px) {
		.topbar-inner {
			flex-direction: row;
			align-items: center;
			justify-content: space-between;
		}

		ul {
			list-style-type: none;
			flex-direction: row;
			justify-content: center;
			gap: 1rem;
		}
	}

    @media (min-width: 1440px) {
    .topbar-inner{
      max-width: 60dvw;
    }
  }
</style>
