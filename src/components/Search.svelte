<script lang="ts">
import Icon from "@components/misc/Icon.svelte";
import I18nKey from "@i18n/i18nKey";
import { i18n } from "@i18n/translation";
import { url } from "@utils/url-utils.ts";
import { onMount } from "svelte";
import type { Pagefind, SearchResult } from "@/global";

let keyword = "";
let result: SearchResult[] = [];
let searched = "";
let input: HTMLInputElement;
let panel: HTMLElement;

// Pagefind (JS + wasm + index) is fetched on first use instead of on every page load.
let pagefindPromise: Promise<Pagefind | null> | undefined;
const loadPagefind = (): Promise<Pagefind | null> => {
	if (!import.meta.env.PROD) return Promise.resolve(null);
	pagefindPromise ??= import(/* @vite-ignore */ url("/pagefind/pagefind.js"))
		.then(async (pagefind: Pagefind) => {
			await pagefind.options({ excerptLength: 20 });
			return pagefind;
		})
		.catch((error) => {
			console.error("Failed to load Pagefind:", error);
			pagefindPromise = undefined;
			return null;
		});
	return pagefindPromise;
};

const fakeResult: SearchResult[] = [
	{
		url: url("/"),
		meta: { title: "This Is a Fake Search Result" },
		excerpt:
			"Because the search cannot work in the <mark>dev</mark> environment.",
	},
];

// Responses can arrive out of order while typing; only the latest query may write results.
let latest = 0;
const search = async (query: string): Promise<void> => {
	const id = ++latest;
	if (!query) {
		result = [];
		searched = "";
		return;
	}
	try {
		let found: SearchResult[] = [];
		if (import.meta.env.DEV) {
			found = fakeResult;
		} else {
			const pagefind = await loadPagefind();
			if (pagefind) {
				const response = await pagefind.search(query);
				found = await Promise.all(
					response.results.slice(0, 8).map((item) => item.data()),
				);
			}
		}
		if (id !== latest) return;
		result = found;
		searched = query;
	} catch (error) {
		console.error("Search error:", error);
		if (id === latest) result = [];
	}
};

$: search(keyword.trim());

onMount(() => {
	const onOpen = () => {
		loadPagefind();
		requestAnimationFrame(() => input?.focus());
	};
	panel.addEventListener("popover:open", onOpen);
	return () => panel.removeEventListener("popover:open", onOpen);
});
</script>

<div class="relative">
	<button class="icon-btn" aria-label={i18n(I18nKey.search)} data-i18n-key={I18nKey.search} data-i18n-attr="aria-label" aria-expanded="false"
		aria-controls="search-panel" data-popover-trigger="search-panel"
		on:pointerenter={loadPagefind} on:focus={loadPagefind}>
		<Icon icon="material-symbols:search" />
	</button>

	<div id="search-panel" class="popover search-panel" data-state="closed" bind:this={panel} role="search">
		<label class="search-field">
			<Icon icon="material-symbols:search" class="search-field__icon" />
			<input bind:this={input} bind:value={keyword} type="search" enterkeyhint="search"
				placeholder={i18n(I18nKey.search)} data-i18n-key={I18nKey.search} data-i18n-attr="placeholder"
				aria-label={i18n(I18nKey.search)} />
		</label>

		{#if result.length > 0}
			<ul class="search-results">
				{#each result as item}
					<li>
						<a href={item.url} class="search-result">
							<span class="search-result__title">{item.meta.title}</span>
							<span class="search-result__excerpt">{@html item.excerpt}</span>
						</a>
					</li>
				{/each}
			</ul>
		{:else if searched}
			<p class="search-empty"><span data-i18n-key={I18nKey.noResults}>{i18n(I18nKey.noResults)}</span> “{searched}”</p>
		{/if}
	</div>
</div>

<style>
	.search-panel {
		width: min(28rem, calc(100vw - 2 * var(--page-pad)));
		max-height: min(32rem, calc(100dvh - 6rem));
		overflow-y: auto;
		overscroll-behavior: contain;
		padding: 0.5rem;
	}

	.search-field {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		height: 2.75rem;
		padding-inline: 0.75rem;
		border-radius: var(--radius);
		background: var(--surface);
		color: var(--muted);
	}

	.search-field input {
		flex: 1;
		min-width: 0;
		background: transparent;
		outline: none;
		color: var(--fg);
	}

	.search-field input::-webkit-search-cancel-button {
		display: none;
	}

	.search-results {
		margin-top: 0.375rem;
	}

	.search-result {
		display: block;
		padding: 0.625rem 0.75rem;
		border-radius: var(--radius);
		transition: background-color 150ms ease;
	}

	.search-result:active {
		background: var(--surface);
	}

	@media (hover: hover) and (pointer: fine) {
		.search-result:hover {
			background: var(--surface);
		}
	}

	.search-result__title {
		display: block;
		font-weight: 600;
		overflow-wrap: anywhere;
	}

	.search-result__excerpt {
		display: block;
		margin-top: 0.125rem;
		font-size: 0.875rem;
		line-height: 1.6;
		color: var(--muted);
		overflow-wrap: anywhere;
	}

	.search-result__excerpt :global(mark) {
		background: transparent;
		color: var(--accent);
	}

	.search-empty {
		padding: 1rem 0.75rem 0.75rem;
		font-size: 0.875rem;
		color: var(--muted);
		overflow-wrap: anywhere;
	}
</style>
