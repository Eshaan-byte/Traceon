// src/lib/profile/utils.ts
// Shared utility functions for the profile analysis pipeline

/**
 * Returns the top N languages sorted by byte count in descending order.
 *
 * Accepts the `languageBytes` record produced by the GitHub fetcher
 * (mapping language names to their total byte counts) and returns an
 * array of language names ranked from most used to least used.
 *
 * @param languageBytes - Record mapping language names to byte counts
 * @param count - Number of top languages to return
 * @returns Array of language name strings, sorted by descending byte count
 */
export function getTopLanguages(
    languageBytes: Record<string, number>,
    count: number,
): string[] {
    return Object.entries(languageBytes)
        .sort((a, b) => b[1] - a[1])
        .slice(0, count)
        .map(([lang]) => lang);
}
