<script lang="ts">
	import favicon from '#lib/assets/favicon.svg';
	import { goto } from '$app/navigation';
	import { authClient } from '#lib/auth.client.ts';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
	const session = authClient.useSession();

	async function logout(e: MouseEvent) {
		e.preventDefault();
		await authClient.signOut();
		goto('/');
	}
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

{#if $session.data}
	<nav class="pure-menu pure-menu-horizontal">
		<a href="/" class="pure-menu-link" onclick={logout}>Log out</a>
	</nav>
{/if}

<main>
	{@render children()}
</main>

<style>
	nav {
		text-align: right;
		border-bottom: 1px solid #fbf9f9;
	}
	main {
		max-width: 40rem;
		margin: 0 auto;
		padding: 1rem;
	}
	/* title on the left, button on the right */
	:global(.header) {
		display: flex;
		justify-content: space-between;
		align-items: center;
	}
</style>
