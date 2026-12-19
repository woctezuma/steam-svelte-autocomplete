<script>
	import { onMount } from "svelte";
	import AutoComplete from "./SimpleAutocomplete.svelte";
	import { apiUrl } from "./config.js";

	let gameList = [];
	let gameListError = "";
	let gameID = "";
	let num_neighbors = "12";

	onMount(async () => {
		try {
			const response = await fetch("game-list.json");
			if (!response.ok) {
				throw new Error(`HTTP ${response.status}`);
			}
			gameList = await response.json();
		} catch (error) {
			gameListError = `Failed to load the game list: ${error.message}`;
		}
	});

	async function searchSimilarAppsByID() {
		const url = `${apiUrl}/similar_apps_from_id?id=${gameID}&n=${num_neighbors}`;
		let response;
		try {
			response = await fetch(url);
		} catch (error) {
			throw new Error(`The similar-games request failed: ${error.message}`, { cause: error });
		}
		if (!response.ok) {
			throw new Error(`The similar-games request failed (HTTP ${response.status}).`);
		}
		return await response.json();
	}

	let result;

	function submitHandler() {
		if (!gameID) {
			result = undefined;
		} else if (!apiUrl) {
			result = Promise.reject(new Error("The similar-games API is not configured. Set apiUrl in src/config.js."));
		} else {
			result = searchSimilarAppsByID();
		}
	}

	function lookForAnotherAppID(id) {
		gameID = id;
		submitHandler();
	}

	let n_search = 10;

	let gameName;

	let disabled = false;
	let showPlaceholder = true;

	let image_ratio = 1.5;
	let width = 292;
	let height = width * image_ratio;
</script>

<style>

</style>

<section class="section">
	<div class="container content">

        <AutoComplete
          items={gameList}
          bind:selectedItem={gameName}
          bind:value={gameID}
          labelFieldName="name"
		  valueFieldName="id"
		  maxItemsToShowInList="{n_search}"
		  onChange={(item) => lookForAnotherAppID(item ? item.id : "")}
          {disabled}
          showClear={true}
          hideArrow={true}
		  placeholder={showPlaceholder ? 'Please select a game' : ''}
		/>

        <button on:click|preventDefault={submitHandler}>Submit</button>

	{#if gameListError}
	<p>{gameListError}</p>
	{/if}

    </div>
    <div class="container content">

	{#if result===undefined}
	<p></p>
	{:else}
	{#await result}
	<p>Loading...</p>
	{:then value}
	{#each value as game, i (game.id)}
		<img class="illustration" title="Match n\u00b0{i+1}: { game.name }"
			 alt = "{ game.name }" width="{width}" height="{height}"
			 on:click={() => lookForAnotherAppID(game.id)}
			 src="{ game.steam_illustration_url }">
	{/each}
    {:catch error}
    {error.message}
	{/await}
	{/if}

    </div>
</section>
