<template>
    <footer class="border-t border-white/5">
        <div class="container-custom px-6 py-20">
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16">
                <!-- Brand -->
                <div class="lg:col-span-1">
                    <NuxtLink to="/" class="inline-block mb-6">
                        <span class="text-2xl font-display tracking-wide text-white">DRIVEX</span>
                    </NuxtLink>
                    <p class="text-dark-500 text-sm leading-relaxed mb-8 font-light">
                        Curated luxury vehicles for the discerning driver. Experience automotive excellence.
                    </p>
                    <div class="flex gap-4">
                        <a v-for="social in socials" :key="social.icon" :href="social.url" target="_blank"
                            class="w-10 h-10 border border-white/10 flex items-center justify-center text-dark-500 hover:border-primary-500 hover:text-primary-500 transition-all duration-300">
                            <i :class="social.icon" class="text-sm"></i>
                        </a>
                    </div>
                </div>

                <!-- Navigation -->
                <div>
                    <h4 class="text-xs tracking-luxury uppercase text-white mb-6">Navigation</h4>
                    <ul class="space-y-4">
                        <li v-for="link in quickLinks" :key="link.to">
                            <NuxtLink :to="link.to"
                                class="text-dark-500 text-sm font-light hover:text-white transition-colors duration-300">
                                {{ link.label }}
                            </NuxtLink>
                        </li>
                    </ul>
                </div>

                <!-- Collection -->
                <div>
                    <h4 class="text-xs tracking-luxury uppercase text-white mb-6">Collection</h4>
                    <ul class="space-y-4">
                        <li v-for="type in vehicleTypes" :key="type">
                            <a href="#"
                                class="text-dark-500 text-sm font-light hover:text-white transition-colors duration-300">
                                {{ type }}
                            </a>
                        </li>
                    </ul>
                </div>

                <!-- Contact -->
                <div>
                    <h4 class="text-xs tracking-luxury uppercase text-white mb-6">Contact</h4>
                    <ul class="space-y-4">
                        <li class="text-dark-500 text-sm font-light">
                            123 Luxury Drive<br>Beverly Hills, CA 90210
                        </li>
                        <li class="text-dark-500 text-sm font-light">
                            +1 (555) 123-4567
                        </li>
                        <li class="text-dark-500 text-sm font-light">
                            concierge@drivex.com
                        </li>
                    </ul>
                </div>
            </div>
        </div>

        <!-- Bottom Bar -->
        <div class="border-t border-white/5">
            <div class="container-custom px-6 py-8 flex flex-col md:flex-row justify-between items-center gap-4">
                <p class="text-dark-600 text-xs tracking-wider">
                    © {{ new Date().getFullYear() }} DRIVEX. All rights reserved.
                </p>
                <div class="flex gap-8">
                    <a href="#"
                        class="text-dark-600 text-xs tracking-wider hover:text-white transition-colors duration-300">Privacy</a>
                    <a href="#"
                        class="text-dark-600 text-xs tracking-wider hover:text-white transition-colors duration-300">Terms</a>
                </div>
            </div>
        </div>
    </footer>
</template>

<script setup lang="ts">
const socials = [
    { icon: 'ti-instagram', url: '#' },
    { icon: 'ti-twitter-alt', url: '#' },
    { icon: 'ti-linkedin', url: '#' }
]

const quickLinks = [
    { label: 'Home', to: '/' },
    { label: 'Collection', to: '/collection' },
    { label: 'Experience', to: '/experience' },
    { label: 'Pricing', to: '/pricing' },
    { label: 'Contact', to: '/contact' }
]

const vehicleTypes = [
    'Sedans',
    'Sports',
    'SUVs',
    'Convertibles',
    'Electric'
]
</script>
