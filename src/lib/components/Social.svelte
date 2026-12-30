<script lang="ts">
    import type { Snippet } from "svelte";

    interface Props {
        name: string;
        image: string;
        href?: string;
        children?: Snippet;
    }

    let { name, image, href = "", children }: Props = $props();
</script>

<section class="flex flex-col gap-1 bg-purple-950/15 hover:bg-purple-950/40">
    <a {href} class="text-center text-xs" aria-label={name}>
        <img width="64" height="64" src={image} alt="{name} link" />
        {@render children?.()}
    </a>
</section>
