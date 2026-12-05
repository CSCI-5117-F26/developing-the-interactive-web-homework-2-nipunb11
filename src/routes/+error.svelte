<script lang="ts">
	import { page } from '$app/state';
</script>

<h1>{page.status}</h1>
<p>{page.status === 404 ? "This page doesn't exist." : page.error?.message}</p>
<a href="/todos" class="pure-button">Back to to-dos</a>
