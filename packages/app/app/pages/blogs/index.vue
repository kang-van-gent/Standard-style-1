<template>
    <div>
        <!-- Hero Section -->
        <section class="relative min-h-[50vh] flex items-center">
            <div class="absolute inset-0">
                <img src="https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=1920&q=80"
                    alt="Luxury car blog" class="w-full h-full object-cover" />
                <div class="absolute inset-0 bg-dark-950/85"></div>
            </div>

            <div class="container-custom relative z-10 px-6 py-32 pt-40">
                <div class="max-w-2xl">
                    <p ref="heroLabel" class="label mb-6 gsap-init">Journal</p>
                    <h1 ref="heroTitle"
                        class="text-5xl md:text-7xl font-display text-white leading-[1.1] mb-8 gsap-init">
                        Insights &<br>Stories
                    </h1>
                    <p ref="heroSubtitle" class="text-lg text-dark-300 font-light leading-relaxed max-w-md gsap-init">
                        Explore the world of luxury automobiles through our curated articles and industry insights.
                    </p>
                </div>
            </div>
        </section>

        <!-- Featured Post -->
        <section class="py-20 px-6">
            <div class="container-custom">
                <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <div class="relative overflow-hidden aspect-[4/3]">
                        <img :src="featuredPost.image" :alt="featuredPost.title"
                            class="w-full h-full object-cover transition-transform duration-700 hover:scale-105" />
                        <div class="absolute top-6 left-6 bg-primary-500 text-dark-950 px-4 py-2">
                            <p class="text-xs tracking-luxury uppercase">Featured</p>
                        </div>
                    </div>
                    <div>
                        <div class="flex items-center gap-4 mb-6">
                            <span class="text-xs tracking-luxury uppercase text-primary-500">{{ featuredPost.category
                            }}</span>
                            <span class="w-1 h-1 bg-dark-600 rounded-full"></span>
                            <span class="text-xs text-dark-500">{{ featuredPost.date }}</span>
                        </div>
                        <h2 class="text-3xl md:text-4xl font-display text-white leading-tight mb-6">
                            {{ featuredPost.title }}
                        </h2>
                        <p class="text-dark-400 font-light leading-relaxed mb-8">
                            {{ featuredPost.excerpt }}
                        </p>
                        <div class="flex items-center justify-between">
                            <div class="flex items-center gap-4">
                                <div
                                    class="w-10 h-10 rounded-full bg-gradient-to-br from-primary-500/20 to-primary-600/20 flex items-center justify-center">
                                    <span class="text-primary-500 font-display text-sm">{{ featuredPost.author.initials
                                    }}</span>
                                </div>
                                <div>
                                    <p class="text-white text-sm">{{ featuredPost.author.name }}</p>
                                    <p class="text-dark-500 text-xs">{{ featuredPost.readTime }}</p>
                                </div>
                            </div>
                            <NuxtLink :to="`/blogs/${featuredPost.slug}`"
                                class="text-xs tracking-luxury uppercase text-primary-500 flex items-center gap-2 hover:gap-3 transition-all">
                                Read Article <i class="ti-arrow-right"></i>
                            </NuxtLink>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Category Filter -->
        <section class="py-8 px-6 border-y border-white/5">
            <div class="container-custom">
                <div class="flex flex-wrap gap-3">
                    <button v-for="category in categories" :key="category" @click="activeCategory = category"
                        class="px-5 py-2 text-xs tracking-luxury uppercase transition-all duration-300" :class="activeCategory === category
                            ? 'bg-primary-500 text-dark-950'
                            : 'border border-white/10 text-dark-400 hover:border-white/30 hover:text-white'">
                        {{ category }}
                    </button>
                </div>
            </div>
        </section>

        <!-- Blog Grid -->
        <section class="py-20 px-6">
            <div class="container-custom">
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <NuxtLink v-for="post in filteredPosts" :key="post.id" :to="`/blogs/${post.slug}`"
                        class="blog-card group cursor-pointer block">
                        <div class="relative overflow-hidden mb-6 aspect-[16/10]">
                            <img :src="post.image" :alt="post.title"
                                class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                            <div class="absolute inset-0 bg-gradient-to-t from-dark-950/60 to-transparent"></div>
                            <span
                                class="absolute top-4 left-4 text-xs tracking-luxury uppercase text-white/80 bg-dark-950/50 backdrop-blur-sm px-3 py-1">
                                {{ post.category }}
                            </span>
                        </div>
                        <div class="flex items-center gap-4 mb-4">
                            <span class="text-xs text-dark-500">{{ post.date }}</span>
                            <span class="w-1 h-1 bg-dark-600 rounded-full"></span>
                            <span class="text-xs text-dark-500">{{ post.readTime }}</span>
                        </div>
                        <h3 class="text-xl font-display text-white mb-3 group-hover:text-primary-500 transition-colors">
                            {{ post.title }}
                        </h3>
                        <p class="text-dark-500 text-sm font-light leading-relaxed mb-6">
                            {{ post.excerpt }}
                        </p>
                        <div class="flex items-center gap-3">
                            <div
                                class="w-8 h-8 rounded-full bg-gradient-to-br from-primary-500/20 to-primary-600/20 flex items-center justify-center">
                                <span class="text-primary-500 font-display text-xs">{{ post.author.initials }}</span>
                            </div>
                            <span class="text-dark-400 text-sm">{{ post.author.name }}</span>
                        </div>
                    </NuxtLink>
                </div>

                <!-- Load More -->
                <div class="text-center mt-16">
                    <button class="btn btn-outline">
                        Load More Articles
                    </button>
                </div>
            </div>
        </section>

        <!-- Newsletter -->
        <section class="py-32 px-6 bg-dark-900/50">
            <div class="container-custom">
                <div class="max-w-2xl mx-auto text-center">
                    <p class="label mb-4">Stay Updated</p>
                    <h2 class="text-4xl md:text-5xl font-display text-white leading-tight mb-6">
                        Subscribe to Our Newsletter
                    </h2>
                    <p class="text-dark-400 font-light leading-relaxed mb-10">
                        Get the latest insights, industry news, and exclusive offers delivered to your inbox.
                    </p>
                    <form @submit.prevent="handleSubscribe" class="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                        <input v-model="email" type="email" required placeholder="Enter your email"
                            class="flex-1 bg-transparent border border-white/10 px-5 py-4 text-white font-light focus:border-primary-500 focus:outline-none transition-colors" />
                        <button type="submit" class="btn btn-primary whitespace-nowrap">
                            Subscribe
                        </button>
                    </form>
                    <p class="text-dark-600 text-xs mt-4">
                        By subscribing, you agree to our Privacy Policy.
                    </p>
                </div>
            </div>
        </section>

        <!-- Popular Tags -->
        <section class="py-20 px-6 border-t border-white/5">
            <div class="container-custom">
                <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
                    <div>
                        <h3 class="text-xl font-display text-white mb-4">Popular Topics</h3>
                        <div class="flex flex-wrap gap-3">
                            <span v-for="tag in popularTags" :key="tag"
                                class="px-4 py-2 border border-white/10 text-dark-400 text-xs tracking-luxury uppercase hover:border-primary-500 hover:text-primary-500 transition-colors cursor-pointer">
                                {{ tag }}
                            </span>
                        </div>
                    </div>
                    <NuxtLink to="/contact" class="btn btn-outline">
                        Contact Editorial
                    </NuxtLink>
                </div>
            </div>
        </section>
    </div>
</template>

<script setup lang="ts">
const { fadeInUp, staggerFadeIn } = useGsap()
const { fetchBlogs, fetchBlogCategories, fetchBlogSettings, getMediaUrl } = useStrapi()

const heroLabel = ref<HTMLElement | null>(null)
const heroTitle = ref<HTMLElement | null>(null)
const heroSubtitle = ref<HTMLElement | null>(null)

const activeCategory = ref('All')
const email = ref('')

// Fetch data from Strapi
const blogs = await fetchBlogs()
const categoriesData = await fetchBlogCategories()
const settings = await fetchBlogSettings()

// Format categories for filter
const categories = computed(() => {
    const cats = categoriesData.map((c: any) => c.name)
    return ['All', ...cats]
})

// Get popular tags from settings or use defaults
const popularTags = computed(() => {
    return settings?.popularTags || ['Supercars', 'Electric Vehicles', 'Classic Cars', 'Motorsport', 'Technology', 'Design']
})

// Helper to format date
const formatDate = (dateStr: string) => {
    if (!dateStr) return ''
    const date = new Date(dateStr)
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

// Transform Strapi blog data to template format
const transformBlog = (blog: any) => ({
    id: blog.id,
    slug: blog.slug,
    title: blog.title,
    excerpt: blog.excerpt,
    image: getMediaUrl(blog.featuredImage) || 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800&q=80',
    category: blog.category?.name || 'Uncategorized',
    date: formatDate(blog.publishedDate || blog.createdAt),
    readTime: blog.readTime || '5 min read',
    isFeatured: blog.isFeatured || false,
    author: {
        name: blog.author?.name || 'Editorial Team',
        initials: blog.author?.initials || 'ET'
    }
})

// Get featured post (first featured one or first post)
const featuredPost = computed(() => {
    const featured = blogs.find((b: any) => b.isFeatured)
    const post = featured || blogs[0]
    if (!post) {
        return {
            id: 0,
            slug: 'no-posts',
            title: 'Coming Soon',
            excerpt: 'Stay tuned for our latest articles and insights.',
            image: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=1200&q=80',
            category: 'Journal',
            date: '',
            readTime: '',
            author: { name: 'Editorial Team', initials: 'ET' }
        }
    }
    return transformBlog(post)
})

// Get all posts except featured
const allPosts = computed(() => {
    return blogs
        .filter((b: any) => b.id !== featuredPost.value.id)
        .map(transformBlog)
})

const filteredPosts = computed(() => {
    if (activeCategory.value === 'All') {
        return allPosts.value
    }
    return allPosts.value.filter((post: any) => post.category === activeCategory.value)
})

const handleSubscribe = () => {
    alert(`Thank you for subscribing with: ${email.value}`)
    email.value = ''
}

onMounted(() => {
    document.querySelectorAll('.gsap-init').forEach(el => el.classList.remove('gsap-init'))

    if (heroLabel.value) fadeInUp(heroLabel.value)
    if (heroTitle.value) fadeInUp(heroTitle.value, 0.1)
    if (heroSubtitle.value) fadeInUp(heroSubtitle.value, 0.2)

    setTimeout(() => {
        staggerFadeIn('.blog-card', 0.1)
    }, 300)
})
</script>

<style scoped>
.gsap-init {
    opacity: 0;
}
</style>
