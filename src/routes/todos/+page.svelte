<script lang="ts">
	import TodoList from '#lib/components/TodoList.svelte';

	let { data } = $props();
</script>

<h1>To-dos</h1>
<a href="/done">See done</a>

<TodoList todos={data.todos} />
