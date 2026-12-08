<script lang="ts">
	import { authClient } from '#lib/auth.client.ts';

	function signIn() {
		authClient.signIn.social({ provider: 'github', callbackURL: '/todos' });
	}
</script>

<div class="splash">
	<h1>Nipun's to-do app</h1>
	<button class="pure-button pure-button-primary" onclick={signIn}>Sign in with GitHub</button>
</div>

<style>
	.splash {
		text-align: center;
		margin-top: 20vh;
	}
</style>
