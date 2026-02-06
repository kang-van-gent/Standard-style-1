<template>
    <div>
        <!-- Hero Section -->
        <section class="relative min-h-[70vh] flex items-center">
            <div class="absolute inset-0">
                <img src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1920&q=80"
                    alt="Luxury car experience" class="w-full h-full object-cover" />
                <div class="absolute inset-0 bg-dark-950/80"></div>
            </div>

            <div class="container-custom relative z-10 px-6 py-32 pt-40">
                <div class="max-w-2xl">
                    <p ref="heroLabel" class="label mb-6 gsap-init">The Experience</p>
                    <h1 ref="heroTitle"
                        class="text-5xl md:text-7xl font-display text-white leading-[1.1] mb-8 gsap-init">
                        Elevate Every<br>Journey
                    </h1>
                    <p ref="heroSubtitle" class="text-lg text-dark-300 font-light leading-relaxed max-w-md gsap-init">
                        Where exceptional service meets automotive excellence. Discover what sets DRIVEX apart.
                    </p>
                </div>
            </div>
        </section>

        <!-- Our Philosophy -->
        <section class="py-32 px-6 border-t border-white/5">
            <div class="container-custom">
                <div class="grid grid-cols-1 lg:grid-cols-2 gap-20">
                    <div>
                        <p class="label mb-4">Our Philosophy</p>
                        <h2 class="text-4xl md:text-5xl font-display text-white leading-tight">
                            More Than a Rental,<br>An Experience
                        </h2>
                    </div>
                    <div class="flex items-center">
                        <p class="text-dark-400 font-light leading-relaxed text-lg">
                            At DRIVEX, we believe that the journey should be as memorable as the destination.
                            Every vehicle in our collection is meticulously selected and maintained to deliver
                            an unparalleled driving experience. From the moment you make a reservation to the
                            instant you return the keys, excellence is our standard.
                        </p>
                    </div>
                </div>
            </div>
        </section>

        <!-- The Journey -->
        <section class="py-32 px-6">
            <div class="container-custom">
                <div class="text-center max-w-2xl mx-auto mb-20">
                    <p class="label mb-4">The Journey</p>
                    <h2 class="text-4xl md:text-5xl font-display text-white">How It Works</h2>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div v-for="(step, index) in journeySteps" :key="step.title"
                        class="relative group text-center md:text-left">
                        <!-- Step number -->
                        <div
                            class="text-6xl font-display text-dark-800 mb-6 group-hover:text-dark-700 transition-colors">
                            {{ String(index + 1).padStart(2, '0') }}
                        </div>
                        <!-- Connector line -->
                        <div v-if="index < journeySteps.length - 1"
                            class="hidden md:block absolute top-8 left-20 right-0 h-px bg-gradient-to-r from-white/10 to-transparent">
                        </div>
                        <h3 class="text-xl font-display text-white mb-3">{{ step.title }}</h3>
                        <p class="text-dark-500 text-sm font-light leading-relaxed">{{ step.description }}</p>
                    </div>
                </div>
            </div>
        </section>

        <!-- Services Grid -->
        <section class="py-32 px-6 bg-dark-900/50">
            <div class="container-custom">
                <div class="flex flex-col md:flex-row md:items-end md:justify-between mb-16">
                    <div>
                        <p class="label mb-4">Premium Services</p>
                        <h2 class="text-4xl md:text-5xl font-display text-white">Tailored to You</h2>
                    </div>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <div v-for="service in services" :key="service.title"
                        class="group border border-white/5 p-8 hover:border-primary-500/30 transition-all duration-500">
                        <div
                            class="w-14 h-14 border border-white/10 flex items-center justify-center mb-6 group-hover:border-primary-500 transition-colors duration-300">
                            <i :class="service.icon" class="text-primary-500 text-xl"></i>
                        </div>
                        <h3 class="text-xl font-display text-white mb-4">{{ service.title }}</h3>
                        <p class="text-dark-500 text-sm font-light leading-relaxed">{{ service.description }}</p>
                    </div>
                </div>
            </div>
        </section>

        <!-- Gallery Section -->
        <section class="py-32 px-6">
            <div class="container-custom">
                <div class="text-center max-w-2xl mx-auto mb-16">
                    <p class="label mb-4">Gallery</p>
                    <h2 class="text-4xl md:text-5xl font-display text-white">Moments of Excellence</h2>
                </div>

                <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div v-for="(image, index) in galleryImages" :key="index" class="group overflow-hidden"
                        :class="{ 'md:col-span-2 md:row-span-2': index === 0 }">
                        <img :src="image" alt="Gallery image"
                            class="w-full h-full object-cover aspect-square transition-transform duration-700 group-hover:scale-105" />
                    </div>
                </div>
            </div>
        </section>

        <!-- Testimonials -->
        <section class="py-32 px-6 border-t border-white/5">
            <div class="container-custom">
                <div class="text-center max-w-2xl mx-auto mb-20">
                    <p class="label mb-4">Testimonials</p>
                    <h2 class="text-4xl md:text-5xl font-display text-white">What Our Clients Say</h2>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div v-for="testimonial in testimonials" :key="testimonial.name"
                        class="border border-white/5 p-8 relative">
                        <i class="ti-quote-left text-primary-500/20 text-4xl absolute top-6 right-6"></i>
                        <div class="flex gap-1 mb-6">
                            <i v-for="n in 5" :key="n" class="ti-star text-primary-500 text-sm"></i>
                        </div>
                        <p class="text-dark-300 font-light leading-relaxed mb-8 italic">
                            "{{ testimonial.quote }}"
                        </p>
                        <div class="flex items-center gap-4">
                            <div
                                class="w-12 h-12 rounded-full bg-gradient-to-br from-primary-500/20 to-primary-600/20 flex items-center justify-center">
                                <span class="text-primary-500 font-display">{{ testimonial.initials }}</span>
                            </div>
                            <div>
                                <p class="text-white font-display">{{ testimonial.name }}</p>
                                <p class="text-dark-500 text-xs">{{ testimonial.title }}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Membership -->
        <section class="py-32 px-6">
            <div class="container-custom">
                <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div class="relative">
                        <img src="https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&q=80"
                            alt="Luxury membership" class="w-full aspect-[4/5] object-cover" />
                        <div class="absolute -bottom-8 -right-8 bg-dark-900 border border-white/10 p-8">
                            <p class="text-xs tracking-luxury uppercase text-dark-400 mb-2">Exclusive Access</p>
                            <p class="text-3xl font-display text-primary-500">VIP Club</p>
                        </div>
                    </div>

                    <div>
                        <p class="label mb-4">Membership</p>
                        <h2 class="text-4xl md:text-5xl font-display text-white leading-tight mb-8">
                            Join the Elite Circle
                        </h2>
                        <p class="text-dark-400 font-light leading-relaxed mb-8">
                            Our VIP membership program offers exclusive benefits for discerning clients
                            who demand the very best. Enjoy priority reservations, complimentary upgrades,
                            and access to limited-edition vehicles.
                        </p>

                        <ul class="space-y-4 mb-12">
                            <li v-for="benefit in membershipBenefits" :key="benefit"
                                class="flex items-center gap-4 text-dark-300">
                                <i class="ti-check text-primary-500"></i>
                                <span class="font-light">{{ benefit }}</span>
                            </li>
                        </ul>

                        <button class="btn btn-primary">
                            Apply for Membership
                        </button>
                    </div>
                </div>
            </div>
        </section>

        <!-- CTA Section -->
        <section class="py-32 px-6 border-t border-white/5">
            <div class="container-custom">
                <div class="text-center max-w-2xl mx-auto">
                    <p class="label mb-4">Get Started</p>
                    <h2 class="text-4xl md:text-5xl font-display text-white leading-tight mb-8">
                        Ready to Experience<br>the Difference?
                    </h2>
                    <p class="text-dark-400 font-light leading-relaxed mb-12">
                        Let us curate your perfect driving experience. Our concierge team is standing by.
                    </p>
                    <div class="flex flex-wrap justify-center gap-4">
                        <button class="btn btn-primary">
                            Reserve Now
                        </button>
                        <button class="btn btn-outline">
                            Contact Us
                        </button>
                    </div>
                </div>
            </div>
        </section>
    </div>
</template>

<script setup lang="ts">
const { fadeInUp } = useGsap()

const heroLabel = ref<HTMLElement | null>(null)
const heroTitle = ref<HTMLElement | null>(null)
const heroSubtitle = ref<HTMLElement | null>(null)

const journeySteps = [
    {
        title: 'Select',
        description: 'Browse our curated collection and choose the perfect vehicle for your journey.'
    },
    {
        title: 'Reserve',
        description: 'Complete your reservation with our streamlined booking process.'
    },
    {
        title: 'Receive',
        description: 'Your vehicle arrives at your preferred location, detailed and ready.'
    },
    {
        title: 'Enjoy',
        description: 'Experience the road like never before with unmatched luxury and performance.'
    }
]

const services = [
    {
        icon: 'ti-location-pin',
        title: 'Doorstep Delivery',
        description: 'We bring your vehicle directly to you—home, office, airport, or hotel. No pickup lines, no waiting.'
    },
    {
        icon: 'ti-headphone-alt',
        title: '24/7 Concierge',
        description: 'Our dedicated team is available around the clock to assist with any request, big or small.'
    },
    {
        icon: 'ti-shield',
        title: 'Premium Insurance',
        description: 'Comprehensive coverage included with every rental, giving you complete peace of mind.'
    },
    {
        icon: 'ti-star',
        title: 'Vehicle Upgrades',
        description: 'Complimentary upgrades when available, ensuring you always have the best experience possible.'
    },
    {
        icon: 'ti-id-badge',
        title: 'Personal Driver',
        description: 'Professional chauffeur services available for any occasion—events, meetings, or leisure.'
    },
    {
        icon: 'ti-gift',
        title: 'Custom Requests',
        description: 'Special amenities, decorations, or arrangements—we make every journey unique.'
    }
]

const galleryImages = [
    'https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?w=800&q=80',
    'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=600&q=80',
    'https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=600&q=80',
    'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=600&q=80',
    'https://images.unsplash.com/photo-1553440569-bcc63803a83d?w=600&q=80'
]

const testimonials = [
    {
        name: 'Alexander Chen',
        initials: 'AC',
        title: 'CEO, Tech Ventures',
        quote: 'DRIVEX transformed my business travel. The seamless service and exceptional vehicles make every trip memorable.'
    },
    {
        name: 'Victoria Hayes',
        initials: 'VH',
        title: 'Film Producer',
        quote: 'The attention to detail is unmatched. From the pristine condition of the cars to the personalized service—perfection.'
    },
    {
        name: 'Marcus Williams',
        initials: 'MW',
        title: 'Professional Athlete',
        quote: 'When I need to arrive in style, DRIVEX is my only call. They understand what luxury truly means.'
    }
]

const membershipBenefits = [
    'Priority access to new vehicles',
    'Complimentary upgrades on every rental',
    'Dedicated personal concierge',
    'Exclusive member-only events',
    'Special rates and extended mileage'
]

onMounted(() => {
    document.querySelectorAll('.gsap-init').forEach(el => el.classList.remove('gsap-init'))

    if (heroLabel.value) fadeInUp(heroLabel.value)
    if (heroTitle.value) fadeInUp(heroTitle.value, 0.1)
    if (heroSubtitle.value) fadeInUp(heroSubtitle.value, 0.2)
})
</script>

<style scoped>
.gsap-init {
    opacity: 0;
}
</style>
