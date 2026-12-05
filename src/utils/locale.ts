import { getI18nConfig } from "emdash";

/**
 * The default locale from the site's Astro `i18n` config, if it names a
 * language this runtime can format. Defaults to Japanese ("ja").
 */
export function getSiteLocale(): string | undefined {
	const locale = getI18nConfig()?.defaultLocale ?? "ja";
	try {
		return Intl.DateTimeFormat.supportedLocalesOf(locale)[0];
	} catch {
		return undefined;
	}
}

/** Formats a date in the site's locale, defaulting to Japanese. */
export function formatDate(date: Date, month: "long" | "short"): string {
	return date.toLocaleDateString(getSiteLocale() ?? "ja-JP", {
		year: "numeric",
		month,
		day: "numeric",
	});
}
