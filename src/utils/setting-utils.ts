import { DARK_MODE, LIGHT_MODE, SYSTEM_MODE } from "@constants/constants.ts";
import { siteConfig } from "@/config";
import type { LIGHT_DARK_MODE } from "@/types/config";

export const THEME_SEQUENCE: LIGHT_DARK_MODE[] = [
	LIGHT_MODE,
	DARK_MODE,
	SYSTEM_MODE,
];

export function applyThemeToDocument(theme: LIGHT_DARK_MODE) {
	const dark =
		theme === DARK_MODE ||
		(theme === SYSTEM_MODE &&
			window.matchMedia("(prefers-color-scheme: dark)").matches);
	const root = document.documentElement;
	root.classList.toggle("dark", dark);
	root.dataset.themeMode = theme;
	// Status bar follows the site theme, not only the OS scheme.
	for (const meta of document.querySelectorAll<HTMLMetaElement>(
		'meta[name="theme-color"]',
	)) {
		meta.content = dark ? "#14161a" : "#fbfbfd";
	}
}

/** Applies a user-chosen theme with a short colour cross-fade (no flash of full brightness). */
export function setTheme(theme: LIGHT_DARK_MODE): void {
	localStorage.setItem("theme", theme);
	const root = document.documentElement;
	const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
	if (!reduce) root.classList.add("theme-switching");
	applyThemeToDocument(theme);
	if (!reduce) {
		window.setTimeout(() => root.classList.remove("theme-switching"), 220);
	}
}

export function getStoredTheme(): LIGHT_DARK_MODE {
	const stored = localStorage.getItem("theme");
	return THEME_SEQUENCE.includes(stored as LIGHT_DARK_MODE)
		? (stored as LIGHT_DARK_MODE)
		: siteConfig.defaultTheme;
}
