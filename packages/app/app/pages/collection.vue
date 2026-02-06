<template>
    <div>
        <!-- Hero Section -->
        <section class="relative min-h-[60vh] flex items-center">
            <div class="absolute inset-0">
                <img :src="heroBgUrl" alt="Luxury car collection" class="w-full h-full object-cover" />
                <div class="absolute inset-0 bg-dark-950/85"></div>
            </div>

            <div class="container-custom relative z-10 px-6 py-32 pt-40">
                <div class="max-w-2xl">
                    <p ref="heroLabel" class="label mb-6 gsap-init">{{ collectionData?.hreoCategory || 'The Collection'
                        }}</p>
                    <h1 ref="heroTitle"
                        class="text-5xl md:text-7xl font-display text-white leading-[1.1] mb-8 gsap-init"
                        v-html="formatTitle(collectionData?.heroTitle || 'Curated<br>Excellence')">
                    </h1>
                    <p ref="heroSubtitle" class="text-lg text-dark-300 font-light leading-relaxed max-w-md gsap-init">
                        {{ collectionData?.hersoSubTitle
                            || 'Explore our handpicked selection of the world\'s most prestigious automobiles.' }}
                    </p>
                </div>
            </div>
        </section>

        <!-- Filter Section -->
        <section class="py-12 px-6 border-b border-white/5">
            <div class="container-custom">
                <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                    <!-- Category Filters -->
                    <div class="flex flex-wrap gap-3">
                        <button v-for="category in categories" :key="category" @click="activeCategory = category"
                            class="px-5 py-2 text-xs tracking-luxury uppercase transition-all duration-300" :class="activeCategory === category
                                ? 'bg-primary-500 text-dark-950'
                                : 'border border-white/10 text-dark-400 hover:border-white/30 hover:text-white'">
                            {{ category }}
                        </button>
                    </div>

                    <!-- Sort -->
                    <div class="flex items-center gap-4">
                        <span class="text-xs tracking-luxury uppercase text-dark-500">Sort by</span>
                        <select v-model="sortBy"
                            class="bg-transparent border border-white/10 px-4 py-2 text-sm text-white focus:border-primary-500 focus:outline-none cursor-pointer">
                            <option value="featured">Featured</option>
                            <option value="price-low">Price: Low to High</option>
                            <option value="price-high">Price: High to Low</option>
                            <option value="name">Name A-Z</option>
                        </select>
                    </div>
                </div>
            </div>
        </section>

        <!-- Vehicles Grid -->
        <section class="py-20 px-6">
            <div class="container-custom">
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <div v-for="car in filteredCars" :key="car.name" class="car-card group cursor-pointer">
                        <div class="relative overflow-hidden mb-6 aspect-[4/3]">
                            <img :src="car.image" :alt="car.name"
                                class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                            <div class="absolute inset-0 bg-gradient-to-t from-dark-950/60 to-transparent"></div>

                            <!-- Category Badge -->
                            <span class="absolute top-6 left-6 text-xs tracking-luxury uppercase text-white/80">
                                {{ car.category }}
                            </span>

                            <!-- Quick View Button -->
                            <button
                                class="absolute bottom-6 right-6 w-12 h-12 bg-white/10 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-primary-500">
                                <i class="ti-eye text-white"></i>
                            </button>
                        </div>

                        <div class="flex justify-between items-start mb-4">
                            <div>
                                <h3 class="text-xl font-display text-white mb-2">{{ car.name }}</h3>
                                <p class="text-dark-500 text-sm font-light">{{ car.specs }}</p>
                            </div>
                            <div class="text-right">
                                <p class="text-primary-500 font-display text-xl">${{ car.price }}</p>
                                <p class="text-dark-600 text-xs">per day</p>
                            </div>
                        </div>

                        <!-- Features -->
                        <div class="flex flex-wrap gap-3 mb-6">
                            <span v-for="feature in car.features" :key="feature"
                                class="px-3 py-1 border border-white/5 text-xs text-dark-400">
                                {{ feature }}
                            </span>
                        </div>

                        <button class="btn btn-outline w-full text-xs py-3">
                            {{ collectionData?.reserveBtn || 'Reserve Now' }}
                        </button>
                    </div>
                </div>

                <!-- Empty State -->
                <div v-if="filteredCars.length === 0" class="text-center py-20">
                    <i class="ti-car text-4xl text-dark-700 mb-4"></i>
                    <p class="text-dark-400 font-light">No vehicles found in this category.</p>
                </div>
            </div>
        </section>

        <!-- Featured Vehicle -->
        <section class="py-32 px-6 bg-dark-900/30">
            <div class="container-custom">
                <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div class="relative">
                        <img :src="featureImageUrl" alt="Featured Vehicle" class="w-full aspect-[4/3] object-cover" />
                        <div class="absolute -bottom-6 -right-6 bg-primary-500 text-dark-950 px-6 py-4">
                            <p class="text-xs tracking-luxury uppercase">{{ collectionData?.badge || 'New Arrival' }}
                            </p>
                        </div>
                    </div>

                    <div>
                        <p class="label mb-4">{{ collectionData?.featuredVehicle || 'Featured Vehicle' }}</p>
                        <h2 class="text-4xl md:text-5xl font-display text-white leading-tight mb-6">
                            {{ collectionData?.featuredTitle || 'Lamborghini Huracán EVO' }}
                        </h2>
                        <p class="text-dark-400 font-light leading-relaxed mb-8">
                            {{ collectionData?.featureSubTitle }}
                        </p>

                        <div class="grid grid-cols-3 gap-8 mb-10">
                            <div>
                                <p class="text-3xl font-display text-white mb-1">{{ collectionData?.horsepowerNum ||
                                    '640' }}</p>
                                <p class="text-xs tracking-luxury uppercase text-dark-500">{{ collectionData?.horsepower
                                    || 'Horsepower' }}</p>
                            </div>
                            <div>
                                <p class="text-3xl font-display text-white mb-1">{{ collectionData?.mphNum || '2.9s' }}
                                </p>
                                <p class="text-xs tracking-luxury uppercase text-dark-500">{{ collectionData?.mph ||
                                    '0-60 MPH' }}</p>
                            </div>
                            <div>
                                <p class="text-3xl font-display text-white mb-1">{{ collectionData?.topSpeedNum || '202'
                                    }}</p>
                                <p class="text-xs tracking-luxury uppercase text-dark-500">{{ collectionData?.topSpeed
                                    || 'Top Speed' }}</p>
                            </div>
                        </div>

                        <div class="flex items-center gap-6">
                            <button class="btn btn-primary">
                                {{ collectionData?.featureBtn || 'Reserve This Vehicle' }}
                            </button>
                            <p class="text-dark-400">
                                <span class="text-primary-500 font-display text-2xl">{{
                                    collectionData?.featureAmountPerDay || '$1,299' }}</span>
                                <span class="text-sm">/day</span>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Vehicle Categories -->
        <section class="py-32 px-6">
            <div class="container-custom">
                <div class="text-center max-w-2xl mx-auto mb-16">
                    <p class="label mb-4">{{ collectionData?.collectionCategory || 'Browse by Category' }}</p>
                    <h2 class="text-4xl md:text-5xl font-display text-white">{{ collectionData?.categoryTitle }}</h2>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <div v-for="cat in categoryCards" :key="cat.name"
                        @click="activeCategory = cat.name; scrollToVehicles()"
                        class="relative overflow-hidden aspect-[3/4] cursor-pointer group">
                        <img :src="cat.image" :alt="cat.name"
                            class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                        <div class="absolute inset-0 bg-gradient-to-t from-dark-950 via-dark-950/50 to-transparent">
                        </div>
                        <div class="absolute bottom-0 left-0 right-0 p-6">
                            <h3 class="text-2xl font-display text-white mb-2">{{ cat.name }}</h3>
                            <p class="text-dark-400 text-sm font-light mb-4">{{ cat.count }} vehicles</p>
                            <span
                                class="text-xs tracking-luxury uppercase text-primary-500 flex items-center gap-2 group-hover:gap-3 transition-all">
                                Explore <i class="ti-arrow-right"></i>
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Special Requests -->
        <section class="py-20 px-6 border-t border-white/5">
            <div class="container-custom">
                <div class="flex flex-col md:flex-row items-center justify-between gap-8">
                    <div>
                        <h3 class="text-2xl font-display text-white mb-2">{{ collectionData?.contactTitle || ' ' }}</h3>
                        <p class="text-dark-400 font-light">{{ collectionData?.contactSubTile || '' }}</p>
                    </div>
                    <NuxtLink to="/contact" class="btn btn-outline">
                        {{ collectionData?.contactBtn || 'Contact Concierge' }}
                    </NuxtLink>
                </div>
            </div>
        </section>
    </div>
</template>

<script setup lang="ts">
const { fadeInUp, staggerFadeIn } = useGsap()
const { fetchCollection, getMediaUrl } = useStrapi()

const heroLabel = ref<HTMLElement | null>(null)
const heroTitle = ref<HTMLElement | null>(null)
const heroSubtitle = ref<HTMLElement | null>(null)

const activeCategory = ref('All')
const sortBy = ref('featured')

// Fetch CMS data
const { data: collectionData } = await useAsyncData('collection', async () => {
    const data = await fetchCollection()
    return data
})

// Computed media URLs
const heroBgUrl = computed(() => {
    if (collectionData.value?.heroBg) {
        return getMediaUrl(collectionData.value.heroBg)
    }
    return 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=1920&q=80'
})

const featureImageUrl = computed(() => {
    if (collectionData.value?.featureImage) {
        return getMediaUrl(collectionData.value.featureImage)
    }
    return 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=900&q=80'
})

// Format title to support line breaks
const formatTitle = (title: string) => {
    if (!title) return ''
    return title.replace(/\n/g, '<br>')
}

const categories = ['All', 'Sports', 'Luxury', 'SUV', 'Exotic', 'Convertible']

const allCars = [
    {
        name: 'Porsche 911 GT3',
        category: 'Sports',
        image: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?w=800&q=80',
        specs: '502 HP · 0-60 in 3.2s',
        price: 599,
        features: ['Manual', 'Track Ready', 'Carbon Fiber']
    },
    {
        name: 'Rolls-Royce Ghost',
        category: 'Luxury',
        image: 'https://images.unsplash.com/photo-1631295868223-63265b40d9e4?w=800&q=80',
        specs: '563 HP · V12 Twin Turbo',
        price: 899,
        features: ['Chauffeur', 'Starlight', 'Bespoke']
    },
    {
        name: 'Range Rover',
        category: 'SUV',
        image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&q=80',
        specs: '395 HP · All-Terrain',
        price: 449,
        features: ['AWD', 'Air Suspension', '7 Seats']
    },
    {
        name: 'Ferrari 488 Spider',
        category: 'Exotic',
        image: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=800&q=80',
        specs: '661 HP · Twin-Turbo V8',
        price: 1199,
        features: ['Convertible', 'Carbon', 'F1 Gearbox']
    },
    {
        name: 'Mercedes-AMG GT',
        category: 'Sports',
        image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&q=80',
        specs: '523 HP · Bi-Turbo V8',
        price: 549,
        features: ['AMG Performance', 'Coupe', 'Race Mode']
    },
    {
        name: 'Bentley Continental GT',
        category: 'Luxury',
        image: 'https://images.unsplash.com/photo-1563720360172-67b8f3dce741?w=800&q=80',
        specs: '626 HP · W12 Engine',
        price: 799,
        features: ['Grand Tourer', 'Handcrafted', 'AWD']
    },
    {
        name: 'Lamborghini Urus',
        category: 'SUV',
        image: 'https://images.unsplash.com/photo-1669215420018-098507ee6212?w=800&q=80',
        specs: '641 HP · Twin-Turbo V8',
        price: 999,
        features: ['Super SUV', 'Carbon', 'Sport Exhaust']
    },
    {
        name: 'McLaren 720S',
        category: 'Exotic',
        image: 'https://images.unsplash.com/photo-1621135802920-133df287f89c?w=800&q=80',
        specs: '710 HP · Twin-Turbo V8',
        price: 1399,
        features: ['Dihedral Doors', 'Carbon Monocell', 'Track']
    },
    {
        name: 'Porsche 911 Turbo S Cabriolet',
        category: 'Convertible',
        image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&q=80',
        specs: '640 HP · Twin-Turbo',
        price: 749,
        features: ['Convertible', 'AWD', 'Sport Chrono']
    },
    {
        name: 'Aston Martin DB11',
        category: 'Luxury',
        image: 'https://images.unsplash.com/photo-1596468138838-6de tried-4cc8bb0e0d?w=800&q=80',
        specs: '528 HP · Twin-Turbo V8',
        price: 699,
        features: ['Grand Tourer', 'British', 'Aeroblade']
    },
    {
        name: 'BMW M8 Competition',
        category: 'Sports',
        image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&q=80',
        specs: '617 HP · Twin-Turbo V8',
        price: 499,
        features: ['M Performance', 'xDrive', 'Carbon Core']
    },
    {
        name: 'Ferrari SF90 Stradale',
        category: 'Exotic',
        image: 'https://images.unsplash.com/photo-1592198084033-aade902d1aae?w=800&q=80',
        specs: '986 HP · Hybrid V8',
        price: 2499,
        features: ['Hybrid', 'AWD', 'Assetto Fiorano']
    }
]

const categoryCards = [
    { name: 'Sports', image: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?w=600&q=80', count: 3 },
    { name: 'Luxury', image: 'https://images.unsplash.com/photo-1631295868223-63265b40d9e4?w=600&q=80', count: 3 },
    { name: 'SUV', image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=600&q=80', count: 2 },
    { name: 'Exotic', image: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=600&q=80', count: 3 }
]

const filteredCars = computed(() => {
    let cars = [...allCars]

    // Filter by category
    if (activeCategory.value !== 'All') {
        cars = cars.filter(car => car.category === activeCategory.value)
    }

    // Sort
    switch (sortBy.value) {
        case 'price-low':
            cars.sort((a, b) => a.price - b.price)
            break
        case 'price-high':
            cars.sort((a, b) => b.price - a.price)
            break
        case 'name':
            cars.sort((a, b) => a.name.localeCompare(b.name))
            break
    }

    return cars
})

const scrollToVehicles = () => {
    window.scrollTo({ top: 600, behavior: 'smooth' })
}

onMounted(() => {
    document.querySelectorAll('.gsap-init').forEach(el => el.classList.remove('gsap-init'))

    if (heroLabel.value) fadeInUp(heroLabel.value)
    if (heroTitle.value) fadeInUp(heroTitle.value, 0.1)
    if (heroSubtitle.value) fadeInUp(heroSubtitle.value, 0.2)

    setTimeout(() => {
        staggerFadeIn('.car-card', 0.1)
    }, 300)
})
</script>

<style scoped>
.gsap-init {
    opacity: 0;
}

select option {
    background-color: #0a0a0a;
    color: white;
}
</style>
