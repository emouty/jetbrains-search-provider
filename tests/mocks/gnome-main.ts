// noinspection JSUnusedGlobalSymbols -- referenced via vitest.config.ts alias for resource:///org/gnome/shell/ui/main.js

/** Providers currently added to the shell search, in the order they were added. */
export const __addedProviders: unknown[] = [];

/** Providers the shell drops on add, as parental controls do: no display, not in the list. */
export const __rejectedProviderIds = new Set<string>();

export function __reset(): void {
    __addedProviders.length = 0;
    __rejectedProviderIds.clear();
}

export const overview = {
    searchController: {
        addProvider(provider: { id?: string, display?: unknown }): void {
            if (provider.id && __rejectedProviderIds.has(provider.id)) return;
            provider.display ??= {};
            __addedProviders.push(provider);
        },
        removeProvider(provider: unknown): void {
            const index = __addedProviders.indexOf(provider);
            if (index >= 0) __addedProviders.splice(index, 1);
        },
        // The shell's provider list is the one addProvider appends to.
        _searchResults: { _providers: __addedProviders, _content: { remove_child() {}, insert_child_at_index() {} } },
    },
};
