<script lang="ts">
    let { artifact }: { artifact: PostItem } = $props();

    const title = $derived(new Date(artifact.created).toLocaleString("DE", { dateStyle: "short" }));
    const type = $derived.by(() => {
        const { media, link } = artifact;
        if (/\.(png|jpg|webp)$/.test(media)) return "image";
        if (/\.(webm|mp4)$/.test(media)) return "video";
        if (media.endsWith(".gif")) return "animation";
        return link ? "link" : "unknown";
    });
</script>

<div>
    <a target="_blank" href={artifact.media || artifact.link}>
        <span class="type-{type}">{title}</span>
        {#if artifact.alt}
            <span class="text-cyan-800 dark:text-cyan-500" title={artifact.alt}>(?)</span>
        {/if}
    </a>
</div>
