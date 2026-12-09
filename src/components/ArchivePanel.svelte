<script lang="ts">
import { onMount } from "svelte";
import I18nKey from "../i18n/i18nKey";
import { i18n } from "../i18n/translation";
import type { PostForList } from "../utils/content-utils";
import {
	getCategoryUrl,
	getPostUrlBySlug,
	getTagUrl,
	url,
} from "../utils/url-utils";

export let sortedPosts: PostForList[] = [];
export let categories: { name: string; count: number }[] = [];
export let tags: { name: string; count: number }[] = [];

type Post = PostForList;
type Filter =
	| { kind: "all" }
	| { kind: "tag" | "category"; value: string }
	| { kind: "uncategorized" };

interface Group {
	year: number;
	posts: Post[];
}

function groupByYear(posts: Post[]): Group[] {
	const grouped = new Map<number, Post[]>();
	for (const post of posts) {
		const year = post.data.published.getFullYear();
		const list = grouped.get(year);
		if (list) list.push(post);
		else grouped.set(year, [post]);
	}
	return [...grouped.entries()]
		.sort((a, b) => b[0] - a[0])
		.map(([year, posts]) => ({ year, posts }));
}

function applyFilter(filter: Filter): Post[] {
	switch (filter.kind) {
		case "tag":
			return sortedPosts.filter((p) => p.data.tags?.includes(filter.value));
		case "category":
			return sortedPosts.filter((p) => p.data.category === filter.value);
		case "uncategorized":
			return sortedPosts.filter((p) => !p.data.category);
		default:
			return sortedPosts;
	}
}

function readFilter(): Filter {
	const params = new URLSearchParams(window.location.search);
	const tag = params.get("tag");
	if (tag) return { kind: "tag", value: tag };
	const category = params.get("category");
	if (category) return { kind: "category", value: category };
	if (params.has("uncategorized")) return { kind: "uncategorized" };
	return { kind: "all" };
}

const uncategorizedLabel = i18n(I18nKey.uncategorized);

// Rendered at build time (all posts) so the archive shows before hydration; onMount
// applies the URL filter and re-groups in the reader's timezone.
let filter: Filter = { kind: "all" };
let groups: Group[] = groupByYear(sortedPosts);
$: total = groups.reduce((n, g) => n + g.posts.length, 0);

const isActive = (f: Filter, kind: string, value?: string) =>
	f.kind === kind &&
	(value === undefined || ("value" in f && f.value === value));

function formatDate(date: Date) {
	const month = (date.getMonth() + 1).toString().padStart(2, "0");
	const day = date.getDate().toString().padStart(2, "0");
	return `${month}-${day}`;
}

onMount(() => {
	filter = readFilter();
	groups = groupByYear(applyFilter(filter));
});
</script>

<div class="archive">
	<nav class="archive-filters" aria-label={i18n(I18nKey.categories)}>
		<a class="chip" href={url("/archive/")} aria-current={isActive(filter, "all") ? "true" : undefined}><span data-i18n-key={I18nKey.all}>{i18n(I18nKey.all)}</span></a>
		{#each categories as c}
			{#if c.name === uncategorizedLabel}
				<a class="chip" href={getCategoryUrl(null)} aria-current={isActive(filter, "uncategorized") ? "true" : undefined}>{c.name}<span class="chip__count">{c.count}</span></a>
			{:else}
				<a class="chip" href={getCategoryUrl(c.name)} aria-current={isActive(filter, "category", c.name) ? "true" : undefined}>{c.name}<span class="chip__count">{c.count}</span></a>
			{/if}
		{/each}
	</nav>
	{#if tags.length > 0}
		<nav class="archive-tags" aria-label={i18n(I18nKey.tags)}>
			{#each tags as t}
				<a class="tag" class:tag--active={isActive(filter, "tag", t.name)} href={getTagUrl(t.name)}
					aria-current={isActive(filter, "tag", t.name) ? "true" : undefined}>#{t.name}</a>
			{/each}
		</nav>
	{/if}

	<p class="archive-count muted">{total} <span data-i18n-key={total === 1 ? I18nKey.postCount : I18nKey.postsCount}>{i18n(total === 1 ? I18nKey.postCount : I18nKey.postsCount)}</span></p>

	{#each groups as group (group.year)}
		<section class="archive-year">
			<h2 class="archive-year__title mono">{group.year}</h2>
			<ol>
				{#each group.posts as post (post.slug)}
					<li>
						<a class="archive-row" href={getPostUrlBySlug(post.slug)}>
							<time class="archive-row__date mono" datetime={post.data.published.toISOString()}>{formatDate(post.data.published)}</time>
							<span class="archive-row__title">{post.data.title}</span>
						</a>
					</li>
				{/each}
			</ol>
		</section>
	{:else}
		<p class="muted" data-i18n-key={I18nKey.noPosts}>{i18n(I18nKey.noPosts)}</p>
	{/each}
</div>

<style>
	.archive-filters {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
	}

	.chip__count {
		font-size: 0.75rem;
		color: var(--muted);
		font-variant-numeric: tabular-nums;
	}

	.archive-tags {
		display: flex;
		flex-wrap: wrap;
		gap: 0.25rem 0.875rem;
		margin-top: 1rem;
	}

	.tag--active {
		color: var(--accent);
	}

	.archive-count {
		margin-top: 2rem;
		font-size: 0.8125rem;
	}

	.archive-year {
		margin-top: 2rem;
	}

	.archive-year__title {
		font-size: 0.875rem;
		font-weight: 600;
		color: var(--muted);
		margin-bottom: 0.5rem;
	}

	.archive-row {
		display: grid;
		grid-template-columns: 3.25rem minmax(0, 1fr);
		gap: 1rem;
		align-items: baseline;
		padding-block: 0.5rem;
	}

	.archive-row__date {
		font-size: 0.8125rem;
		color: var(--muted);
	}

	.archive-row__title {
		overflow-wrap: anywhere;
		transition: color 150ms ease;
	}

	@media (hover: hover) and (pointer: fine) {
		.archive-row:hover .archive-row__title {
			color: var(--accent);
		}
	}
</style>
