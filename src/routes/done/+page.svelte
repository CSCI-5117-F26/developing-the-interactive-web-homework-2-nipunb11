<script lang="ts">
	import TodoList from '#lib/components/TodoList.svelte';

	let { data } = $props();
</script>

<h1>Done</h1>
<a href="/todos" class="pure-button">Back</a>

<TodoList todos={data.todos} />
