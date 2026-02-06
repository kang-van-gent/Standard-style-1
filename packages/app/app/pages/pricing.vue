<template>
    <div>
        <!-- Hero Section -->
        <section class="relative min-h-[60vh] flex items-center">
            <div class="absolute inset-0">
                <img src="https://images.unsplash.com/photo-1619767886558-efdc259cde1a?w=1920&q=80"
                    alt="Luxury vehicles" class="w-full h-full object-cover" />
                <div class="absolute inset-0 bg-dark-950/85"></div>
            </div>

            <div class="container-custom relative z-10 px-6 py-32 pt-40">
                <div class="max-w-2xl">
                    <p ref="heroLabel" class="label mb-6 gsap-init">Transparent Pricing</p>
                    <h1 ref="heroTitle"
                        class="text-5xl md:text-7xl font-display text-white leading-[1.1] mb-8 gsap-init">
                        Investment in<br>Excellence
                    </h1>
                    <p ref="heroSubtitle" class="text-lg text-dark-300 font-light leading-relaxed max-w-md gsap-init">
                        Clear, straightforward pricing with no hidden fees. Premium service included with every rental.
                    </p>
                </div>
            </div>
        </section>

        <!-- Pricing Tiers -->
        <section class="py-32 px-6">
            <div class="container-custom">
                <div class="text-center max-w-2xl mx-auto mb-20">
                    <p class="label mb-4">Choose Your Experience</p>
                    <h2 class="text-4xl md:text-5xl font-display text-white">Rental Packages</h2>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div v-for="tier in pricingTiers" :key="tier.name"
                        class="relative border p-8 transition-all duration-500"
                        :class="tier.featured ? 'border-primary-500 bg-dark-900/50' : 'border-white/5 hover:border-white/10'">
                        <!-- Featured badge -->
                        <div v-if="tier.featured"
                            class="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary-500 text-dark-950 text-xs tracking-luxury uppercase px-4 py-2">
                            Most Popular
                        </div>

                        <div class="text-center mb-8">
                            <h3 class="text-2xl font-display text-white mb-2">{{ tier.name }}</h3>
                            <p class="text-dark-500 text-sm font-light">{{ tier.description }}</p>
                        </div>

                        <div class="text-center mb-8 pb-8 border-b border-white/5">
                            <p class="text-dark-500 text-sm mb-2">Starting from</p>
                            <p class="text-5xl font-display text-white mb-1">${{ tier.price }}</p>
                            <p class="text-dark-500 text-xs">per day</p>
                        </div>

                        <ul class="space-y-4 mb-8">
                            <li v-for="feature in tier.features" :key="feature" class="flex items-start gap-3">
                                <i class="ti-check text-primary-500 mt-0.5"></i>
                                <span class="text-dark-300 text-sm font-light">{{ feature }}</span>
                            </li>
                        </ul>

                        <button class="w-full" :class="tier.featured ? 'btn btn-primary' : 'btn btn-outline'">
                            Select Package
                        </button>
                    </div>
                </div>
            </div>
        </section>

        <!-- Vehicle Categories -->
        <section class="py-32 px-6 bg-dark-900/30">
            <div class="container-custom">
                <div class="flex flex-col md:flex-row md:items-end md:justify-between mb-16">
                    <div>
                        <p class="label mb-4">By Category</p>
                        <h2 class="text-4xl md:text-5xl font-display text-white">Vehicle Rates</h2>
                    </div>
                </div>

                <div class="overflow-x-auto">
                    <table class="w-full min-w-[600px]">
                        <thead>
                            <tr class="border-b border-white/10">
                                <th class="text-left py-6 text-xs tracking-luxury uppercase text-dark-500 font-normal">
                                    Category</th>
                                <th class="text-left py-6 text-xs tracking-luxury uppercase text-dark-500 font-normal">
                                    Examples</th>
                                <th class="text-right py-6 text-xs tracking-luxury uppercase text-dark-500 font-normal">
                                    Daily</th>
                                <th class="text-right py-6 text-xs tracking-luxury uppercase text-dark-500 font-normal">
                                    Weekly</th>
                                <th class="text-right py-6 text-xs tracking-luxury uppercase text-dark-500 font-normal">
                                    Monthly</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="category in vehicleCategories" :key="category.name"
                                class="border-b border-white/5 hover:bg-white/[0.02] transition-colors">
                                <td class="py-6">
                                    <p class="text-white font-display text-lg">{{ category.name }}</p>
                                </td>
                                <td class="py-6">
                                    <p class="text-dark-400 text-sm font-light">{{ category.examples }}</p>
                                </td>
                                <td class="py-6 text-right">
                                    <p class="text-primary-500 font-display">${{ category.daily }}</p>
                                </td>
                                <td class="py-6 text-right">
                                    <p class="text-white font-display">${{ category.weekly }}</p>
                                </td>
                                <td class="py-6 text-right">
                                    <p class="text-white font-display">${{ category.monthly }}</p>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </section>

        <!-- What's Included -->
        <section class="py-32 px-6">
            <div class="container-custom">
                <div class="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                    <div>
                        <p class="label mb-4">All-Inclusive</p>
                        <h2 class="text-4xl md:text-5xl font-display text-white leading-tight mb-8">
                            What's Included
                        </h2>
                        <p class="text-dark-400 font-light leading-relaxed mb-12">
                            Every DRIVEX rental includes premium services at no extra cost.
                            We believe luxury should be effortless, with no surprise fees.
                        </p>

                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <div v-for="item in includedItems" :key="item.title" class="flex gap-4 group">
                                <div
                                    class="w-10 h-10 border border-white/10 flex items-center justify-center flex-shrink-0 group-hover:border-primary-500 transition-colors">
                                    <i :class="item.icon" class="text-primary-500 text-sm"></i>
                                </div>
                                <div>
                                    <h4 class="text-white font-display mb-1">{{ item.title }}</h4>
                                    <p class="text-dark-500 text-xs font-light">{{ item.description }}</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="relative">
                        <img src="https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=800&q=80"
                            alt="Luxury car interior" class="w-full aspect-square object-cover" />
                    </div>
                </div>
            </div>
        </section>

        <!-- Add-ons -->
        <section class="py-32 px-6 border-t border-white/5">
            <div class="container-custom">
                <div class="text-center max-w-2xl mx-auto mb-16">
                    <p class="label mb-4">Enhance Your Experience</p>
                    <h2 class="text-4xl md:text-5xl font-display text-white">Optional Add-Ons</h2>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <div v-for="addon in addons" :key="addon.title"
                        class="border border-white/5 p-6 hover:border-white/10 transition-colors group">
                        <div class="flex items-center justify-between mb-4">
                            <i :class="addon.icon" class="text-primary-500 text-xl"></i>
                            <span class="text-primary-500 font-display">${{ addon.price }}</span>
                        </div>
                        <h4 class="text-white font-display mb-2">{{ addon.title }}</h4>
                        <p class="text-dark-500 text-sm font-light">{{ addon.description }}</p>
                    </div>
                </div>
            </div>
        </section>

        <!-- FAQ -->
        <section class="py-32 px-6 bg-dark-900/30">
            <div class="container-custom">
                <div class="grid grid-cols-1 lg:grid-cols-2 gap-20">
                    <div>
                        <p class="label mb-4">FAQ</p>
                        <h2 class="text-4xl md:text-5xl font-display text-white leading-tight mb-8">
                            Common Questions
                        </h2>
                        <p class="text-dark-400 font-light leading-relaxed mb-8">
                            Can't find what you're looking for? Our concierge team is available 24/7 to assist.
                        </p>
                        <button class="btn btn-outline">
                            Contact Support
                        </button>
                    </div>

                    <div class="space-y-6">
                        <div v-for="(faq, index) in faqs" :key="index" class="border-b border-white/5 pb-6">
                            <button @click="toggleFaq(index)"
                                class="w-full flex items-center justify-between text-left group">
                                <h4
                                    class="text-white font-display text-lg group-hover:text-primary-500 transition-colors">
                                    {{ faq.question }}
                                </h4>
                                <i :class="activeFaq === index ? 'ti-minus' : 'ti-plus'"
                                    class="text-primary-500 transition-transform"></i>
                            </button>
                            <Transition name="slide">
                                <p v-show="activeFaq === index"
                                    class="text-dark-400 text-sm font-light leading-relaxed mt-4">
                                    {{ faq.answer }}
                                </p>
                            </Transition>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- CTA Section -->
        <section class="py-32 px-6">
            <div class="container-custom">
                <div class="text-center max-w-2xl mx-auto">
                    <p class="label mb-4">Get Started</p>
                    <h2 class="text-4xl md:text-5xl font-display text-white leading-tight mb-8">
                        Ready to Reserve?
                    </h2>
                    <p class="text-dark-400 font-light leading-relaxed mb-12">
                        Custom quotes available for extended rentals and special requests.
                    </p>
                    <div class="flex flex-wrap justify-center gap-4">
                        <button class="btn btn-primary">
                            Reserve Now
                        </button>
                        <button class="btn btn-outline">
                            Request Quote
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
const activeFaq = ref<number | null>(null)

const pricingTiers = [
    {
        name: 'Essential',
        description: 'Perfect for weekend getaways',
        price: 299,
        featured: false,
        features: [
            '200 miles per day included',
            'Standard insurance coverage',
            'Airport pickup & drop-off',
            '24/7 roadside assistance',
            'Complimentary car wash'
        ]
    },
    {
        name: 'Premium',
        description: 'Our most popular choice',
        price: 499,
        featured: true,
        features: [
            'Unlimited mileage',
            'Premium insurance coverage',
            'Doorstep delivery anywhere',
            'Priority 24/7 concierge',
            'Complimentary upgrades',
            'Flexible cancellation'
        ]
    },
    {
        name: 'Elite',
        description: 'The ultimate experience',
        price: 899,
        featured: false,
        features: [
            'Unlimited mileage',
            'Comprehensive insurance',
            'Personal chauffeur option',
            'Dedicated concierge',
            'Guaranteed upgrades',
            'VIP event access',
            'Multi-vehicle discounts'
        ]
    }
]

const vehicleCategories = [
    { name: 'Sports', examples: 'Porsche 911, BMW M4, Audi R8', daily: 499, weekly: 2999, monthly: 9999 },
    { name: 'Luxury Sedan', examples: 'Mercedes S-Class, BMW 7 Series', daily: 399, weekly: 2499, monthly: 7999 },
    { name: 'SUV', examples: 'Range Rover, G-Wagon, Escalade', daily: 449, weekly: 2799, monthly: 8999 },
    { name: 'Exotic', examples: 'Lamborghini, Ferrari, McLaren', daily: 999, weekly: 5999, monthly: 19999 },
    { name: 'Ultra Luxury', examples: 'Rolls-Royce, Bentley, Maybach', daily: 899, weekly: 5499, monthly: 17999 }
]

const includedItems = [
    { icon: 'ti-shield', title: 'Insurance', description: 'Premium coverage included' },
    { icon: 'ti-infinite', title: 'Mileage', description: 'Generous daily allowance' },
    { icon: 'ti-headphone-alt', title: 'Support', description: '24/7 concierge service' },
    { icon: 'ti-car', title: 'Delivery', description: 'Free airport pickup' },
    { icon: 'ti-spray', title: 'Cleaning', description: 'Full detail on return' },
    { icon: 'ti-mobile', title: 'Tech', description: 'GPS & connectivity' }
]

const addons = [
    { icon: 'ti-user', title: 'Additional Driver', price: 25, description: 'Per day, fully insured' },
    { icon: 'ti-car', title: 'Personal Chauffeur', price: 150, description: 'Professional driver service' },
    { icon: 'ti-location-pin', title: 'Doorstep Delivery', price: 75, description: 'Anywhere in the city' },
    { icon: 'ti-camera', title: 'Photo Package', price: 199, description: 'Professional photoshoot' }
]

const faqs = [
    {
        question: 'What documents do I need to rent?',
        answer: 'You\'ll need a valid driver\'s license (held for at least 2 years), proof of insurance, and a major credit card. International guests need a valid passport and international driving permit.'
    },
    {
        question: 'Is there a security deposit?',
        answer: 'Yes, we hold a security deposit on your credit card. The amount varies by vehicle category, ranging from $1,000 to $10,000. This is fully refundable upon safe return of the vehicle.'
    },
    {
        question: 'What is your cancellation policy?',
        answer: 'Premium and Elite packages include flexible cancellation up to 24 hours before pickup. Essential packages can be cancelled up to 72 hours in advance for a full refund.'
    },
    {
        question: 'Do you offer long-term rentals?',
        answer: 'Absolutely. We offer significant discounts for weekly and monthly rentals. Contact our concierge team for custom quotes on extended rentals.'
    },
    {
        question: 'What happens if the car breaks down?',
        answer: 'Our 24/7 roadside assistance team will handle everything. We\'ll either resolve the issue on-site or deliver a replacement vehicle to your location within hours.'
    }
]

const toggleFaq = (index: number) => {
    activeFaq.value = activeFaq.value === index ? null : index
}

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

.slide-enter-active,
.slide-leave-active {
    transition: all 0.3s ease;
}

.slide-enter-from,
.slide-leave-to {
    opacity: 0;
    transform: translateY(-10px);
}
</style>
