<template>
    <div>
        <!-- Hero Section -->
        <section class="relative min-h-[60vh] flex items-center">
            <div class="absolute inset-0">
                <img src="https://images.unsplash.com/photo-1489824904134-891ab64532f1?w=1920&q=80"
                    alt="Luxury car showroom" class="w-full h-full object-cover" />
                <div class="absolute inset-0 bg-dark-950/85"></div>
            </div>

            <div class="container-custom relative z-10 px-6 py-32 pt-40">
                <div class="max-w-2xl">
                    <p ref="heroLabel" class="label mb-6 gsap-init">Get in Touch</p>
                    <h1 ref="heroTitle"
                        class="text-5xl md:text-7xl font-display text-white leading-[1.1] mb-8 gsap-init">
                        Let's Start<br>a Conversation
                    </h1>
                    <p ref="heroSubtitle" class="text-lg text-dark-300 font-light leading-relaxed max-w-md gsap-init">
                        Our concierge team is ready to assist you with reservations, inquiries, or bespoke requests.
                    </p>
                </div>
            </div>
        </section>

        <!-- Contact Section -->
        <section class="py-32 px-6">
            <div class="container-custom">
                <div class="grid grid-cols-1 lg:grid-cols-2 gap-20">
                    <!-- Contact Form -->
                    <div>
                        <p class="label mb-4">Send a Message</p>
                        <h2 class="text-3xl md:text-4xl font-display text-white mb-8">
                            How Can We Help?
                        </h2>

                        <form @submit.prevent="handleSubmit" class="space-y-6">
                            <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                <div>
                                    <label class="block text-xs tracking-luxury uppercase text-dark-500 mb-3">
                                        First Name
                                    </label>
                                    <input v-model="form.firstName" type="text" required
                                        class="w-full bg-transparent border border-white/10 px-5 py-4 text-white font-light focus:border-primary-500 focus:outline-none transition-colors"
                                        placeholder="John" />
                                </div>
                                <div>
                                    <label class="block text-xs tracking-luxury uppercase text-dark-500 mb-3">
                                        Last Name
                                    </label>
                                    <input v-model="form.lastName" type="text" required
                                        class="w-full bg-transparent border border-white/10 px-5 py-4 text-white font-light focus:border-primary-500 focus:outline-none transition-colors"
                                        placeholder="Doe" />
                                </div>
                            </div>

                            <div>
                                <label class="block text-xs tracking-luxury uppercase text-dark-500 mb-3">
                                    Email Address
                                </label>
                                <input v-model="form.email" type="email" required
                                    class="w-full bg-transparent border border-white/10 px-5 py-4 text-white font-light focus:border-primary-500 focus:outline-none transition-colors"
                                    placeholder="john@example.com" />
                            </div>

                            <div>
                                <label class="block text-xs tracking-luxury uppercase text-dark-500 mb-3">
                                    Phone Number
                                </label>
                                <input v-model="form.phone" type="tel"
                                    class="w-full bg-transparent border border-white/10 px-5 py-4 text-white font-light focus:border-primary-500 focus:outline-none transition-colors"
                                    placeholder="+1 (555) 000-0000" />
                            </div>

                            <div>
                                <label class="block text-xs tracking-luxury uppercase text-dark-500 mb-3">
                                    Subject
                                </label>
                                <select v-model="form.subject" required
                                    class="w-full bg-dark-950 border border-white/10 px-5 py-4 text-white font-light focus:border-primary-500 focus:outline-none transition-colors appearance-none cursor-pointer">
                                    <option value="" disabled>Select a subject</option>
                                    <option value="reservation">New Reservation</option>
                                    <option value="inquiry">General Inquiry</option>
                                    <option value="corporate">Corporate Rental</option>
                                    <option value="membership">VIP Membership</option>
                                    <option value="feedback">Feedback</option>
                                    <option value="other">Other</option>
                                </select>
                            </div>

                            <div>
                                <label class="block text-xs tracking-luxury uppercase text-dark-500 mb-3">
                                    Message
                                </label>
                                <textarea v-model="form.message" rows="5" required
                                    class="w-full bg-transparent border border-white/10 px-5 py-4 text-white font-light focus:border-primary-500 focus:outline-none transition-colors resize-none"
                                    placeholder="Tell us about your requirements..."></textarea>
                            </div>

                            <button type="submit" class="btn btn-primary w-full sm:w-auto">
                                Send Message
                            </button>
                        </form>
                    </div>

                    <!-- Contact Info -->
                    <div>
                        <p class="label mb-4">Contact Information</p>
                        <h2 class="text-3xl md:text-4xl font-display text-white mb-8">
                            Reach Us Directly
                        </h2>

                        <div class="space-y-8 mb-12">
                            <div v-for="info in contactInfo" :key="info.title" class="flex gap-6 group">
                                <div
                                    class="w-14 h-14 border border-white/10 flex items-center justify-center flex-shrink-0 group-hover:border-primary-500 transition-colors">
                                    <i :class="info.icon" class="text-primary-500 text-xl"></i>
                                </div>
                                <div>
                                    <h4 class="text-white font-display text-lg mb-1">{{ info.title }}</h4>
                                    <p class="text-dark-400 font-light">{{ info.line1 }}</p>
                                    <p v-if="info.line2" class="text-dark-400 font-light">{{ info.line2 }}</p>
                                </div>
                            </div>
                        </div>

                        <!-- Hours -->
                        <div class="border border-white/5 p-8 mb-12">
                            <h4 class="text-white font-display text-lg mb-6">Business Hours</h4>
                            <div class="space-y-3">
                                <div v-for="hour in businessHours" :key="hour.day" class="flex justify-between text-sm">
                                    <span class="text-dark-400 font-light">{{ hour.day }}</span>
                                    <span class="text-white">{{ hour.time }}</span>
                                </div>
                            </div>
                        </div>

                        <!-- Social Links -->
                        <div>
                            <h4 class="text-xs tracking-luxury uppercase text-dark-500 mb-4">Follow Us</h4>
                            <div class="flex gap-4">
                                <a v-for="social in socials" :key="social.name" :href="social.url" target="_blank"
                                    class="w-12 h-12 border border-white/10 flex items-center justify-center hover:border-primary-500 hover:text-primary-500 transition-colors text-dark-400">
                                    <i :class="social.icon"></i>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Map Section -->
        <section class="py-32 px-6 border-t border-white/5">
            <div class="container-custom">
                <div class="text-center max-w-2xl mx-auto mb-16">
                    <p class="label mb-4">Our Locations</p>
                    <h2 class="text-4xl md:text-5xl font-display text-white">Visit Us</h2>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div v-for="location in locations" :key="location.city"
                        class="border border-white/5 p-8 hover:border-primary-500/30 transition-colors group">
                        <h3 class="text-2xl font-display text-white mb-4">{{ location.city }}</h3>
                        <p class="text-dark-400 font-light text-sm leading-relaxed mb-6">
                            {{ location.address }}
                        </p>
                        <div class="space-y-2 text-sm">
                            <p class="text-dark-500">
                                <i class="ti-mobile mr-2 text-primary-500"></i>
                                {{ location.phone }}
                            </p>
                            <p class="text-dark-500">
                                <i class="ti-email mr-2 text-primary-500"></i>
                                {{ location.email }}
                            </p>
                        </div>
                        <a href="#"
                            class="inline-flex items-center gap-2 text-xs tracking-luxury uppercase text-primary-500 mt-6 group-hover:gap-3 transition-all">
                            Get Directions <i class="ti-arrow-right"></i>
                        </a>
                    </div>
                </div>
            </div>
        </section>

        <!-- Emergency Section -->
        <section class="py-20 px-6 bg-dark-900/50">
            <div class="container-custom">
                <div class="flex flex-col md:flex-row items-center justify-between gap-8">
                    <div class="flex items-center gap-6">
                        <div class="w-16 h-16 border border-primary-500 flex items-center justify-center">
                            <i class="ti-headphone-alt text-primary-500 text-2xl"></i>
                        </div>
                        <div>
                            <h3 class="text-xl font-display text-white mb-1">24/7 Roadside Assistance</h3>
                            <p class="text-dark-400 font-light">Available around the clock for emergencies</p>
                        </div>
                    </div>
                    <a href="tel:+18005551234" class="btn btn-primary">
                        <i class="ti-mobile mr-3"></i>
                        1-800-555-1234
                    </a>
                </div>
            </div>
        </section>

        <!-- CTA Section -->
        <section class="py-32 px-6">
            <div class="container-custom">
                <div class="text-center max-w-2xl mx-auto">
                    <p class="label mb-4">Quick Reservation</p>
                    <h2 class="text-4xl md:text-5xl font-display text-white leading-tight mb-8">
                        Prefer to Book Online?
                    </h2>
                    <p class="text-dark-400 font-light leading-relaxed mb-12">
                        Browse our collection and reserve your dream car in just a few clicks.
                    </p>
                    <NuxtLink to="/" class="btn btn-primary">
                        View Collection
                    </NuxtLink>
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

const form = reactive({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
})

const contactInfo = [
    {
        icon: 'ti-location-pin',
        title: 'Main Showroom',
        line1: '123 Luxury Lane, Beverly Hills',
        line2: 'California 90210, USA'
    },
    {
        icon: 'ti-mobile',
        title: 'Phone',
        line1: '+1 (310) 555-0100',
        line2: '+1 (800) 555-1234 (Toll Free)'
    },
    {
        icon: 'ti-email',
        title: 'Email',
        line1: 'concierge@drivex.com',
        line2: 'reservations@drivex.com'
    }
]

const businessHours = [
    { day: 'Monday - Friday', time: '9:00 AM - 8:00 PM' },
    { day: 'Saturday', time: '10:00 AM - 6:00 PM' },
    { day: 'Sunday', time: '11:00 AM - 5:00 PM' },
    { day: 'Concierge', time: '24/7 Available' }
]

const socials = [
    { name: 'Instagram', icon: 'ti-instagram', url: '#' },
    { name: 'Facebook', icon: 'ti-facebook', url: '#' },
    { name: 'Twitter', icon: 'ti-twitter', url: '#' },
    { name: 'LinkedIn', icon: 'ti-linkedin', url: '#' }
]

const locations = [
    {
        city: 'Los Angeles',
        address: '123 Luxury Lane, Beverly Hills, California 90210',
        phone: '+1 (310) 555-0100',
        email: 'la@drivex.com'
    },
    {
        city: 'Miami',
        address: '456 Ocean Drive, Miami Beach, Florida 33139',
        phone: '+1 (305) 555-0200',
        email: 'miami@drivex.com'
    },
    {
        city: 'New York',
        address: '789 Park Avenue, Manhattan, New York 10021',
        phone: '+1 (212) 555-0300',
        email: 'nyc@drivex.com'
    }
]

const handleSubmit = () => {
    // Handle form submission
    console.log('Form submitted:', form)
    alert('Thank you for your message. Our team will contact you shortly.')

    // Reset form
    form.firstName = ''
    form.lastName = ''
    form.email = ''
    form.phone = ''
    form.subject = ''
    form.message = ''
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

select option {
    background-color: #0a0a0a;
    color: white;
}
</style>
