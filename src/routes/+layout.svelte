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
	<nav><a href="/" onclick={logout}>Log out</a></nav>
{/if}

{@render children()}
