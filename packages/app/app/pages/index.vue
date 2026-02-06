<template>
    <div>
        <!-- Hero Section -->
        <section class="relative min-h-screen flex items-center">
            <!-- Background -->
            <div class="absolute inset-0">
                <img :src="heroBgUrl" alt="Luxury car" class="w-full h-full object-cover" />
                <div class="absolute inset-0 bg-dark-950/70"></div>
            </div>

            <div class="container-custom relative z-10 px-6 py-32">
                <div class="max-w-2xl">
                    <p ref="heroLabel" class="label mb-6 gsap-init">{{ homeData?.heroCategory || 'Luxury Car Rental' }}
                    </p>

                    <h1 ref="heroTitle"
                        class="text-5xl md:text-7xl font-display text-white leading-[1.1] mb-8 gsap-init"
                        v-html="formatTitle(homeData?.heroTiltle || 'The Art of<br>Driving')">
                    </h1>

                    <p ref="heroSubtitle"
                        class="text-lg text-dark-300 font-light leading-relaxed mb-12 max-w-md gsap-init">
                        {{ homeData?.heroSubText ||
                            'Experience automotive excellence with our curated collection of luxury vehicles.' }}
                    </p>

                    <div ref="heroCta" class="flex flex-wrap gap-4 gsap-init">
                        <button class="btn btn-primary">
                            {{ homeData?.heroPrimaryBtn || 'View Collection' }}
                        </button>
                        <button class="btn btn-outline">
                            {{ homeData?.heroSecondBtn || 'Learn More' }}
                        </button>
                    </div>
                </div>
            </div>

            <!-- Scroll indicator -->
            <div class="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3">
                <span class="text-xs tracking-luxury uppercase text-dark-500">Scroll</span>
                <div class="w-px h-12 bg-gradient-to-b from-white/30 to-transparent"></div>
            </div>
        </section>

        <!-- Featured Collection -->
        <section class="py-32 px-6">
            <div class="container-custom">
                <div class="flex flex-col md:flex-row md:items-end md:justify-between mb-16">
                    <div>
                        <p class="label mb-4">{{ homeData?.sectionCollection || 'The Collection' }}</p>
                        <h2 class="text-4xl md:text-5xl font-display text-white">{{ homeData?.collectionTitle ||
                            'Featured Vehicles' }}</h2>
                    </div>
                    <a href="/collection"
                        class="text-xs tracking-luxury uppercase text-dark-400 hover:text-primary-500 transition-colors mt-6 md:mt-0">
                        {{ homeData?.collectionViewAll || 'View All' }} <i class="ti-arrow-right ml-2"></i>
                    </a>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div v-for="(car, index) in featuredCars" :key="car.name" class="car-card group cursor-pointer"
                        :class="{ 'md:col-span-2': index === 0 }">
                        <div class="relative overflow-hidden mb-6"
                            :class="index === 0 ? 'aspect-[16/9]' : 'aspect-[4/3]'">
                            <img :src="car.image" :alt="car.name"
                                class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                            <div class="absolute inset-0 bg-gradient-to-t from-dark-950/60 to-transparent"></div>
                            <span class="absolute top-6 left-6 text-xs tracking-luxury uppercase text-white/80">
                                {{ car.category }}
                            </span>
                        </div>
                        <div class="flex justify-between items-start">
                            <div>
                                <h3 class="text-xl font-display text-white mb-2">{{ car.name }}</h3>
                                <p class="text-dark-500 text-sm font-light">{{ car.specs }}</p>
                            </div>
                            <div class="text-right">
                                <p class="text-primary-500 font-display text-xl">${{ car.price }}</p>
                                <p class="text-dark-600 text-xs">per day</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Experience Section -->
        <section class="py-32 px-6 border-t border-white/5">
            <div class="container-custom">
                <div class="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                    <div>
                        <p class="label mb-4">{{ homeData?.sectionExprience || 'The Experience' }}</p>
                        <h2 class="text-4xl md:text-5xl font-display text-white leading-tight mb-8">
                            {{ homeData?.exprienceTitle || 'Beyond Transportation' }}
                        </h2>
                        <p class="text-dark-400 font-light leading-relaxed mb-12">
                            {{ homeData?.exprienceSubText }}
                        </p>

                        <div class="space-y-8">
                            <div v-for="feature in features" :key="feature.title" class="flex gap-6 group">
                                <div
                                    class="w-12 h-12 border border-white/10 flex items-center justify-center flex-shrink-0 group-hover:border-primary-500 transition-colors duration-300">
                                    <i :class="feature.icon" class="text-primary-500"></i>
                                </div>
                                <div>
                                    <h4 class="text-white font-display text-lg mb-2">{{ feature.title }}</h4>
                                    <p class="text-dark-500 text-sm font-light leading-relaxed">{{ feature.description
                                        }}</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="relative">
                        <img :src="experienceImageUrl" alt="Luxury interior" class="w-full aspect-[4/5] object-cover" />
                        <div class="absolute -bottom-8 -left-8 bg-dark-900 border border-white/10 p-8">
                            <p class="text-5xl font-display text-primary-500 mb-2">{{ homeData?.yearsOfExcellenceNum ||
                                '15+' }}</p>
                            <p class="text-xs tracking-luxury uppercase text-dark-400">{{ homeData?.yearsOfExcellence ||
                                'Years of Excellence' }}</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Stats -->
        <section class="py-20 px-6 border-t border-b border-white/5">
            <div class="container-custom">
                <div class="grid grid-cols-2 md:grid-cols-4 gap-8">
                    <div v-for="stat in stats" :key="stat.label" class="text-center">
                        <p class="text-4xl md:text-5xl font-display text-white mb-2">{{ stat.value }}</p>
                        <p class="text-xs tracking-luxury uppercase text-dark-500">{{ stat.label }}</p>
                    </div>
                </div>
            </div>
        </section>

        <!-- CTA Section -->
        <section class="py-32 px-6">
            <div class="container-custom">
                <div class="text-center max-w-2xl mx-auto">
                    <p class="label mb-4">{{ homeData?.ctaCategory || 'Begin Your Journey' }}</p>
                    <h2 class="text-4xl md:text-5xl font-display text-white leading-tight mb-8"
                        v-html="formatTitle(homeData?.ctaTiltle || 'Ready to Experience<br>Exceptional?')">
                    </h2>
                    <p class="text-dark-400 font-light leading-relaxed mb-12">
                        {{ homeData?.ctaSubTitle ||
                            'Contact our concierge team to curate your perfect driving experience.' }}
                    </p>
                    <button class="btn btn-primary">
                        {{ homeData?.ctaBtn || 'Reserve Now' }}
                    </button>
                </div>
            </div>
        </section>
    </div>
</template>

<script setup lang="ts">
const { fadeInUp, staggerFadeIn } = useGsap()
const { fetchHome, getMediaUrl } = useStrapi()

const heroLabel = ref<HTMLElement | null>(null)
const heroTitle = ref<HTMLElement | null>(null)
const heroSubtitle = ref<HTMLElement | null>(null)
const heroCta = ref<HTMLElement | null>(null)

// Fetch CMS data
const { data: homeData } = await useAsyncData('home', async () => {
    const data = await fetchHome()
    return data
})

// Computed media URLs
const heroBgUrl = computed(() => {
    if (homeData.value?.heroBg) {
        return getMediaUrl(homeData.value.heroBg)
    }
    return 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1920&q=80'
})

const experienceImageUrl = computed(() => {
    if (homeData.value?.exprience) {
        return getMediaUrl(homeData.value.exprience)
    }
    return 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&q=80'
})

// Format title to support line breaks
const formatTitle = (title: string) => {
    if (!title) return ''
    return title.replace(/\n/g, '<br>')
}

// Computed features from CMS
const features = computed(() => [
    {
        icon: 'ti-key',
        title: homeData.value?.exprienceBull1 || 'White Glove Delivery',
        description: homeData.value?.exprienceBull1Sub || 'Your vehicle delivered to your preferred location, detailed and ready.'
    },
    {
        icon: 'ti-headphone-alt',
        title: homeData.value?.exprienceBull2 || '24/7 Concierge',
        description: homeData.value?.exprienceBull2Sub || 'Dedicated support team available around the clock for any request.'
    },
    {
        icon: 'ti-shield',
        title: homeData.value?.exprienceBull3 || 'Comprehensive Coverage',
        description: homeData.value?.exprienceBull3Sub || 'Premium insurance included with every reservation for peace of mind.'
    }
])

// Computed stats from CMS
const stats = computed(() => [
    { value: homeData.value?.luxuryVehiclesNum || '50+', label: homeData.value?.luxuryVehicles || 'Luxury Vehicles' },
    { value: homeData.value?.yearsExperienceNum || '15+', label: homeData.value?.yearsExperience || 'Years Experience' },
    { value: homeData.value?.happyClientsNum || '10K+', label: homeData.value?.happyClients || 'Happy Clients' },
    { value: homeData.value?.clientRatingNum || '4.9', label: homeData.value?.clientRating || 'Client Rating' }
])

const featuredCars = [
    {
        name: 'Porsche 911 GT3',
        category: 'Sports',
        image: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?w=1200&q=80',
        specs: '502 HP · 0-60 in 3.2s',
        price: 599
    },
    {
        name: 'Rolls-Royce Ghost',
        category: 'Luxury',
        image: 'https://images.unsplash.com/photo-1631295868223-63265b40d9e4?w=800&q=80',
        specs: '563 HP · V12 Twin Turbo',
        price: 899
    },
    {
        name: 'Range Rover',
        category: 'SUV',
        image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&q=80',
        specs: '395 HP · All-Terrain',
        price: 449
    }
]

onMounted(() => {
    document.querySelectorAll('.gsap-init').forEach(el => el.classList.remove('gsap-init'))

    if (heroLabel.value) fadeInUp(heroLabel.value)
    if (heroTitle.value) fadeInUp(heroTitle.value, 0.1)
    if (heroSubtitle.value) fadeInUp(heroSubtitle.value, 0.2)
    if (heroCta.value) fadeInUp(heroCta.value, 0.3)

    setTimeout(() => {
        staggerFadeIn('.car-card', 0.15)
    }, 500)
})
</script>

<style scoped>
.gsap-init {
    opacity: 0;
}
</style>
