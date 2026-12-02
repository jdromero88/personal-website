<script lang="ts">
	import '../app.css';
	import favicon from '#lib/assets/favicon.svg';
	import type { LayoutProps } from './$types';
	import Header from '#lib/components/Header.svelte';
	import Footer from '#lib/components/Footer.svelte';

	let { children }: LayoutProps = $props();

	const author = 'Jose Romero';
	const siteDescription =
		'Full-Stack Web Developer with a passion for creating apps that solve problems and make people’s lives easier.';
	const keywords = 'José Romero, Washington DC, Front End Web Developer, Software Engineer';
	const ogImage = 'https://josedromero.com/static/media/joseromero.f041898e.jpg';
	const ogTitle = 'José Romero - Full-Stack Web developer.';
	const ogDescription = siteDescription;
	const ogURL = 'https://jdromero88.github.io/personal-website/';
	const ogSiteName = author;
</script>

<svelte:head>
	<!-- open graph -->
	<meta name="author" content={author} />
	<meta
		name="description"
		content={siteDescription}/>
	<meta
		name="keywords"
		content={keywords}
	/>
	<meta
		property="og:image"
		content={ogImage}
	/>
	<meta property="og:title" content={ogTitle} />
	<meta
		property="og:description"
		content={ogDescription}
	/>
	<meta property="og:url" content={ogURL} />
	<meta property="og:site_name" content={ogSiteName} />
	<meta name="twitter:title" content={author} />
	<meta name="twitter:card" content="summary_large_image" />
	<meta
		name="twitter:description"
		content={ogDescription}
	/>
	<meta name="twitter:creator" content="@jodarove" />
	<meta
		name="twitter:image"
		content={ogImage}
	/>
	<title>{author} | Software Engineer</title>
	<!-- end open graph -->
	<link rel="icon" href={favicon} />
	<script src="https://kit.fontawesome.com/9ee3bd98a5.js" crossorigin="anonymous"></script>
	<link rel="preconnect" href="https://fonts.googleapis.com" />
	<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
	<link
		href="https://fonts.googleapis.com/css2?family=Fira+Code:wght@300..700&family=Inconsolata:wght@200..900&display=swap"
		rel="stylesheet"
	/>
</svelte:head>

<Header />
<div class="app">
	{@render children()}
</div>
<Footer />
