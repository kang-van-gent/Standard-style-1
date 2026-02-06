<template>
    <div>
        <!-- Article Hero -->
        <section class="relative min-h-[70vh] flex items-end">
            <div class="absolute inset-0">
                <img :src="article.image" :alt="article.title" class="w-full h-full object-cover" />
                <div class="absolute inset-0 bg-gradient-to-t from-dark-950 via-dark-950/70 to-dark-950/30"></div>
            </div>

            <div class="container-custom relative z-10 px-6 pb-20 pt-40">
                <!-- Breadcrumb -->
                <nav ref="breadcrumb" class="flex items-center gap-3 mb-8 gsap-init">
                    <NuxtLink to="/" class="text-dark-400 text-sm hover:text-white transition-colors">Home</NuxtLink>
                    <i class="ti-angle-right text-dark-600 text-xs"></i>
                    <NuxtLink to="/blogs" class="text-dark-400 text-sm hover:text-white transition-colors">Journal
                    </NuxtLink>
                    <i class="ti-angle-right text-dark-600 text-xs"></i>
                    <span class="text-primary-500 text-sm">{{ article.category }}</span>
                </nav>

                <div class="max-w-4xl">
                    <p ref="heroCategory" class="label mb-6 gsap-init">{{ article.category }}</p>
                    <h1 ref="heroTitle"
                        class="text-4xl md:text-6xl font-display text-white leading-[1.1] mb-8 gsap-init">
                        {{ article.title }}
                    </h1>

                    <div ref="heroMeta" class="flex flex-wrap items-center gap-6 gsap-init">
                        <div class="flex items-center gap-3">
                            <div
                                class="w-12 h-12 rounded-full bg-gradient-to-br from-primary-500/20 to-primary-600/20 flex items-center justify-center">
                                <span class="text-primary-500 font-display">{{ article.author.initials }}</span>
                            </div>
                            <div>
                                <p class="text-white font-medium">{{ article.author.name }}</p>
                                <p class="text-dark-500 text-sm">{{ article.author.role }}</p>
                            </div>
                        </div>
                        <div class="flex items-center gap-4 text-dark-400 text-sm">
                            <span class="flex items-center gap-2">
                                <i class="ti-calendar"></i>
                                {{ article.date }}
                            </span>
                            <span class="w-1 h-1 bg-dark-600 rounded-full"></span>
                            <span class="flex items-center gap-2">
                                <i class="ti-timer"></i>
                                {{ article.readTime }}
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Article Content -->
        <section class="py-20 px-6">
            <div class="container-custom">
                <div class="grid grid-cols-1 lg:grid-cols-12 gap-16">
                    <!-- Main Content -->
                    <article class="lg:col-span-8">
                        <!-- Lead paragraph -->
                        <p class="text-xl text-dark-300 font-light leading-relaxed mb-12">
                            {{ article.excerpt }}
                        </p>

                        <!-- Article body -->
                        <div class="prose-luxury" v-if="article.content" v-html="article.content"></div>
                        <div class="prose-luxury" v-else>
                            <p>
                                The automotive industry stands at a pivotal crossroads. As environmental consciousness
                                becomes increasingly central to consumer decisions, luxury automakers are demonstrating
                                that the pursuit of sustainability need not come at the expense of performance,
                                craftsmanship, or the visceral thrill that defines the supercar experience.
                            </p>

                            <h2>A New Era of Performance</h2>
                            <p>
                                Electric powertrains have fundamentally reimagined what's possible in high-performance
                                vehicles. The instant torque delivery characteristic of electric motors creates an
                                immediacy of response that traditional internal combustion engines simply cannot match.
                                This isn't merely a technical advantage—it's a complete redefinition of the driving
                                experience.
                            </p>

                            <blockquote>
                                "The transition to electric isn't about compromise. It's about discovering new
                                dimensions of performance that were previously impossible."
                                <cite>— Chief Engineer, Luxury Automotive Division</cite>
                            </blockquote>

                            <p>
                                Consider the acceleration figures: many electric hypercars now achieve 0-60 mph times
                                that hover around two seconds. This represents not just an incremental improvement but a
                                quantum leap in capability. The sensation of such acceleration—smooth, silent, and
                                seemingly limitless—creates an entirely new vocabulary of automotive excitement.
                            </p>

                            <h2>Design Philosophy Evolved</h2>
                            <p>
                                The absence of a traditional powertrain has liberated designers from long-standing
                                constraints. Without the need to accommodate large engines, exhausts, and complex
                                transmission systems, the sculptural possibilities have expanded dramatically. Interiors
                                become more spacious, proportions more dramatic, and the relationship between form and
                                function more fluid.
                            </p>

                            <figure>
                                <img src="https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=1200&q=80"
                                    alt="Electric supercar interior" />
                                <figcaption>The minimalist interior of next-generation electric supercars emphasizes
                                    driver focus and technological integration.</figcaption>
                            </figure>

                            <p>
                                Yet this evolution in design language doesn't represent a departure from the core values
                                that have always defined luxury automobiles. Rather, it's an expression of those values
                                through new means. The attention to detail, the quality of materials, the seamless
                                integration of technology—these hallmarks remain paramount.
                            </p>

                            <h2>The Sound of the Future</h2>
                            <p>
                                One of the most frequently discussed aspects of electric supercars is the absence of
                                traditional engine sound. For enthusiasts who have grown up with the symphony of
                                naturally aspirated engines or the whoosh of turbochargers, this represents a
                                significant shift.
                            </p>

                            <p>
                                However, a new sonic landscape is emerging. The whine of electric motors at high RPM,
                                the rushing of air, the enhanced awareness of tire grip and chassis feedback—these
                                create a different but no less engaging auditory experience. Some manufacturers are even
                                developing synthetic soundscapes that respond to driving inputs, creating an entirely
                                new category of automotive experience.
                            </p>

                            <h2>Sustainability Without Sacrifice</h2>
                            <p>
                                Perhaps the most significant achievement of modern electric supercars is the
                                demonstration that environmental responsibility and automotive passion can coexist.
                                Range anxiety is increasingly becoming a relic of earlier electric vehicle generations,
                                with current models offering capabilities that match or exceed their combustion
                                counterparts.
                            </p>

                            <p>
                                Charging infrastructure continues to expand rapidly, and the integration of home
                                charging solutions means that for many owners, the convenience actually surpasses that
                                of traditional refueling. The supercar of tomorrow promises not just fewer compromises,
                                but potentially none at all.
                            </p>

                            <h2>Looking Ahead</h2>
                            <p>
                                As we witness this transformation, it's clear that the future of the supercar is bright
                                indeed. The marriage of cutting-edge technology with traditional craftsmanship is
                                producing vehicles that honor the legacy of automotive excellence while charting an
                                entirely new course.
                            </p>

                            <p>
                                For those who love driving—truly love it—this evolution represents not an ending but a
                                beginning. The electric supercar era promises to deliver experiences we've never
                                imagined, wrapped in the luxury and exclusivity that define this remarkable segment of
                                the automotive world.
                            </p>
                        </div>

                        <!-- Tags -->
                        <div class="mt-12 pt-12 border-t border-white/10">
                            <p class="text-sm text-dark-500 mb-4">Tags</p>
                            <div class="flex flex-wrap gap-3">
                                <span v-for="tag in article.tags" :key="tag"
                                    class="px-4 py-2 border border-white/10 text-dark-400 text-xs tracking-luxury uppercase hover:border-primary-500 hover:text-primary-500 transition-colors cursor-pointer">
                                    {{ tag }}
                                </span>
                            </div>
                        </div>

                        <!-- Share -->
                        <div class="mt-8 flex items-center gap-6">
                            <p class="text-sm text-dark-500">Share</p>
                            <div class="flex items-center gap-4">
                                <a href="#" class="text-dark-400 hover:text-primary-500 transition-colors">
                                    <i class="ti-twitter-alt text-lg"></i>
                                </a>
                                <a href="#" class="text-dark-400 hover:text-primary-500 transition-colors">
                                    <i class="ti-facebook text-lg"></i>
                                </a>
                                <a href="#" class="text-dark-400 hover:text-primary-500 transition-colors">
                                    <i class="ti-linkedin text-lg"></i>
                                </a>
                                <a href="#" class="text-dark-400 hover:text-primary-500 transition-colors">
                                    <i class="ti-link text-lg"></i>
                                </a>
                            </div>
                        </div>
                    </article>

                    <!-- Sidebar -->
                    <aside class="lg:col-span-4">
                        <div class="sticky top-32 space-y-10">
                            <!-- Related Articles -->
                            <div class="bg-dark-900/50 p-8 border border-white/5">
                                <p class="text-xs tracking-luxury uppercase text-dark-500 mb-6">Related Articles</p>
                                <div class="space-y-6">
                                    <article v-for="related in relatedArticles" :key="related.id"
                                        class="group cursor-pointer">
                                        <NuxtLink :to="`/blogs/${related.slug}`" class="block">
                                            <div class="aspect-[16/9] overflow-hidden mb-4">
                                                <img :src="related.image" :alt="related.title"
                                                    class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                                            </div>
                                            <p class="text-xs text-dark-500 mb-2">{{ related.date }}</p>
                                            <h4
                                                class="text-white font-display text-sm leading-snug group-hover:text-primary-500 transition-colors">
                                                {{ related.title }}
                                            </h4>
                                        </NuxtLink>
                                    </article>
                                </div>
                            </div>
                        </div>
                    </aside>
                </div>
            </div>
        </section>

        <!-- Author CTA -->
        <section class="py-20 px-6 bg-dark-900/50">
            <div class="container-custom">
                <div class="max-w-3xl mx-auto text-center">
                    <p class="label mb-4">Continue Reading</p>
                    <h2 class="text-3xl md:text-4xl font-display text-white leading-tight mb-8">
                        Explore More Stories
                    </h2>
                    <div class="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <NuxtLink to="/blogs" class="btn btn-primary">
                            View All Articles
                        </NuxtLink>
                        <NuxtLink to="/contact" class="btn btn-outline">
                            Contact Editorial
                        </NuxtLink>
                    </div>
                </div>
            </div>
        </section>

        <!-- Next/Prev Navigation -->
        <section class="border-t border-white/5">
            <div class="grid grid-cols-1 md:grid-cols-2">
                <NuxtLink v-if="prevArticle" :to="`/blogs/${prevArticle.slug}`"
                    class="group p-12 flex items-center gap-6 hover:bg-dark-900/50 transition-colors border-r border-white/5">
                    <i class="ti-arrow-left text-2xl text-dark-600 group-hover:text-primary-500 transition-colors"></i>
                    <div>
                        <p class="text-xs tracking-luxury uppercase text-dark-500 mb-2">Previous Article</p>
                        <p class="text-white font-display group-hover:text-primary-500 transition-colors">{{
                            prevArticle.title }}</p>
                    </div>
                </NuxtLink>
                <div v-else class="p-12 border-r border-white/5"></div>

                <NuxtLink v-if="nextArticle" :to="`/blogs/${nextArticle.slug}`"
                    class="group p-12 flex items-center justify-end gap-6 hover:bg-dark-900/50 transition-colors text-right">
                    <div>
                        <p class="text-xs tracking-luxury uppercase text-dark-500 mb-2">Next Article</p>
                        <p class="text-white font-display group-hover:text-primary-500 transition-colors">{{
                            nextArticle.title }}</p>
                    </div>
                    <i class="ti-arrow-right text-2xl text-dark-600 group-hover:text-primary-500 transition-colors"></i>
                </NuxtLink>
                <div v-else class="p-12"></div>
            </div>
        </section>
    </div>
</template>

<script setup lang="ts">
const route = useRoute()
const { fadeInUp } = useGsap()
const { fetchBlogBySlug, fetchBlogs, getMediaUrl } = useStrapi()

const breadcrumb = ref<HTMLElement | null>(null)
const heroCategory = ref<HTMLElement | null>(null)
const heroTitle = ref<HTMLElement | null>(null)
const heroMeta = ref<HTMLElement | null>(null)

// Helper to format date
const formatDate = (dateStr: string) => {
    if (!dateStr) return ''
    const date = new Date(dateStr)
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

// Fetch blog data from Strapi
const slug = route.params.slug as string
console.log('Fetching blog with slug:', slug)
const blogData = await fetchBlogBySlug(slug)
console.log('Blog data received:', blogData)
const allBlogs = await fetchBlogs()
console.log('All blogs:', allBlogs)

// Transform Strapi data to template format
// CKEditor outputs HTML directly, no parsing needed
const transformBlog = (blog: any) => ({
    id: blog.id,
    slug: blog.slug,
    title: blog.title,
    excerpt: blog.excerpt,
    content: blog.content || '',
    image: getMediaUrl(blog.featuredImage) || 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=1920&q=80',
    category: blog.category?.name || 'Uncategorized',
    date: formatDate(blog.publishedDate || blog.createdAt),
    readTime: blog.readTime || '5 min read',
    tags: blog.tags || [],
    author: {
        name: blog.author?.name || 'Editorial Team',
        initials: blog.author?.initials || 'ET',
        role: blog.author?.role || 'Contributor',
        bio: blog.author?.bio || 'A passionate contributor to our luxury automotive journal.',
        twitter: blog.author?.twitter || '',
        linkedin: blog.author?.linkedin || ''
    }
})

// Default article if not found
const defaultArticle = {
    id: 0,
    slug: 'not-found',
    title: 'Article Not Found',
    excerpt: 'The article you are looking for could not be found.',
    content: '',
    image: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=1920&q=80',
    category: 'Journal',
    date: '',
    readTime: '',
    tags: [],
    author: {
        name: 'Editorial Team',
        initials: 'ET',
        role: 'Contributor',
        bio: '',
        twitter: '',
        linkedin: ''
    }
}

const article = blogData ? transformBlog(blogData) : defaultArticle

// Find current index for prev/next navigation
const currentIndex = allBlogs.findIndex((b: any) => b.slug === slug)
const prevBlog = currentIndex > 0 ? allBlogs[currentIndex - 1] : null
const nextBlog = currentIndex < allBlogs.length - 1 && currentIndex >= 0 ? allBlogs[currentIndex + 1] : null

const prevArticle = prevBlog ? { slug: prevBlog.slug, title: prevBlog.title } : null
const nextArticle = nextBlog ? { slug: nextBlog.slug, title: nextBlog.title } : null

// Related articles by same category
const relatedArticles = computed(() => {
    return allBlogs
        .filter((b: any) => b.id !== article.id && b.category?.name === article.category)
        .slice(0, 2)
        .map((b: any) => ({
            id: b.id,
            slug: b.slug,
            title: b.title,
            image: getMediaUrl(b.featuredImage) || 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=400&q=80',
            date: formatDate(b.publishedDate || b.createdAt)
        }))
})

useHead({
    title: `${article.title} | Luxe Auto Journal`
})

onMounted(() => {
    document.querySelectorAll('.gsap-init').forEach(el => el.classList.remove('gsap-init'))

    if (breadcrumb.value) fadeInUp(breadcrumb.value)
    if (heroCategory.value) fadeInUp(heroCategory.value, 0.1)
    if (heroTitle.value) fadeInUp(heroTitle.value, 0.2)
    if (heroMeta.value) fadeInUp(heroMeta.value, 0.3)
})
</script>

<style scoped>
.gsap-init {
    opacity: 0;
}

/* Prose styling for article content */
.prose-luxury {
    @apply text-dark-300 font-light leading-relaxed;
}

.prose-luxury :deep(p) {
    @apply mb-6;
}

.prose-luxury :deep(h1) {
    @apply text-3xl md:text-4xl font-display text-white mt-12 mb-6;
}

.prose-luxury :deep(h2) {
    @apply text-2xl md:text-3xl font-display text-white mt-12 mb-6;
}

.prose-luxury :deep(h3) {
    @apply text-xl md:text-2xl font-display text-white mt-10 mb-4;
}

.prose-luxury :deep(h4) {
    @apply text-lg md:text-xl font-display text-white mt-8 mb-4;
}

.prose-luxury :deep(blockquote) {
    @apply border-l-2 border-primary-500 pl-6 py-2 my-8 italic text-xl text-dark-200;
}

.prose-luxury :deep(blockquote p) {
    @apply mb-2;
}

.prose-luxury :deep(figure) {
    @apply my-10;
}

.prose-luxury :deep(img) {
    @apply w-full rounded-sm my-8;
}

.prose-luxury :deep(figcaption) {
    @apply text-sm text-dark-500 mt-4 text-center;
}

.prose-luxury :deep(a) {
    @apply text-primary-500 hover:text-primary-400 transition-colors underline;
}

.prose-luxury :deep(ul) {
    @apply list-disc pl-6 mb-6 space-y-2;
}

.prose-luxury :deep(ol) {
    @apply list-decimal pl-6 mb-6 space-y-2;
}

.prose-luxury :deep(li) {
    @apply text-dark-300;
}

.prose-luxury :deep(strong) {
    @apply font-semibold text-white;
}

.prose-luxury :deep(em) {
    @apply italic;
}

.prose-luxury :deep(code) {
    @apply bg-dark-800 text-primary-400 px-2 py-1 rounded text-sm font-mono;
}

.prose-luxury :deep(pre) {
    @apply bg-dark-800 p-4 rounded-sm my-6 overflow-x-auto;
}

.prose-luxury :deep(pre code) {
    @apply bg-transparent p-0;
}

.prose-luxury :deep(hr) {
    @apply border-white/10 my-12;
}

.prose-luxury :deep(table) {
    @apply w-full my-8 border-collapse;
}

.prose-luxury :deep(th) {
    @apply text-left text-white font-display p-3 border-b border-white/10;
}

.prose-luxury :deep(td) {
    @apply p-3 border-b border-white/5;
}
</style>
