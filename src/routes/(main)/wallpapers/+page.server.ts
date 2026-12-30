import { getContent } from "#lib/server/content.ts";
import type { PageServerLoad } from "./$types";

export const load = (() => ({
    wallpapers: getContent().backgrounds
})) satisfies PageServerLoad;
