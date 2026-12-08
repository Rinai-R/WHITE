import type { DARK_MODE, LIGHT_MODE, SYSTEM_MODE } from "@constants/constants";
import type I18nKey from "@i18n/i18nKey";

export type SiteConfig = {
	title: string;
	subtitle?: string;
	lang:
		| "en"
		| "zh"
		| "zh_CN"
		| "zh_TW"
		| "ja"
		| "ko"
		| "es"
		| "th"
		| "vi"
		| "tr"
		| "id"
		| "fr"
		| "de"
		| "ru"
		| "ar";
	defaultTheme: typeof SYSTEM_MODE | typeof LIGHT_MODE | typeof DARK_MODE;
	toc: {
		enable: boolean;
		depth: 1 | 2 | 3;
	};
	favicon: Favicon[];
};

export type Favicon = {
	src: string;
	theme?: "light" | "dark";
	sizes?: string;
};

export enum LinkPreset {
	Home = 0,
	Archive = 1,
	Notes = 2,
	About = 3,
	Friends = 4,
}

export type NavBarLink = {
	name: string;
	url: string;
	external?: boolean;
	icon?: string;
	i18nKey?: I18nKey;
	children?: NavBarLink[];
};

export type NavBarConfig = {
	links: (NavBarLink | LinkPreset)[];
};

export type ProfileConfig = {
	avatar?: string;
	name: string;
	bio?: string;
	location?: string;
	links: {
		name: string;
		url: string;
		icon: string;
	}[];
};

export type LicenseConfig = {
	enable: boolean;
	name: string;
	url: string;
};

export type LIGHT_DARK_MODE =
	| typeof LIGHT_MODE
	| typeof DARK_MODE
	| typeof SYSTEM_MODE;

export type ExpressiveCodeConfig = {
	/** [light, dark]; the dark one is applied under :root.dark. */
	themes: [string, string];
};

export type MusicPlayerConfig = {
	enable: boolean;
};
