<template>
    <header class="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        :class="scrolled ? 'bg-dark-950/95 backdrop-blur-md' : 'bg-transparent'">
        <div class="container-custom px-6">
            <nav class="flex items-center justify-between h-24">
                <!-- Logo -->
                <NuxtLink to="/" class="group">
                    <span
                        class="text-2xl font-display tracking-wide text-white group-hover:text-primary-500 transition-colors duration-300">DRIVEX</span>
                </NuxtLink>

                <!-- Desktop Navigation -->
                <div class="hidden md:flex items-center gap-12">
                    <NuxtLink v-for="link in navLinks" :key="link.to" :to="link.to"
                        class="text-xs tracking-luxury uppercase text-dark-400 hover:text-white transition-colors duration-300">
                        {{ link.label }}
                    </NuxtLink>
                </div>

                <!-- CTA -->
                <div class="hidden md:flex items-center gap-8">

                    <button class="btn btn-primary text-xs py-3 px-6">
                        Reserve
                    </button>
                </div>

                <!-- Mobile Menu Button -->
                <button @click="mobileMenuOpen = !mobileMenuOpen" class="md:hidden text-white p-2">
                    <i :class="mobileMenuOpen ? 'ti-close' : 'ti-menu'" class="text-xl"></i>
                </button>
            </nav>
        </div>

        <!-- Mobile Menu -->
        <Transition name="fade">
            <div v-show="mobileMenuOpen" class="md:hidden bg-dark-950 border-t border-white/5">
                <div class="container-custom px-6 py-8 space-y-6">
                    <NuxtLink v-for="link in navLinks" :key="link.to" :to="link.to"
                        class="block text-xs tracking-luxury uppercase text-dark-400 hover:text-white transition-colors py-2"
                        @click="mobileMenuOpen = false">
                        {{ link.label }}
                    </NuxtLink>
                    <div class="pt-6 border-t border-white/5">
                        <button class="btn btn-primary w-full text-xs">
                            Reserve Now
                        </button>
                    </div>
                </div>
            </div>
        </Transition>
    </header>
</template>

<script setup lang="ts">
const mobileMenuOpen = ref(false)
const scrolled = ref(false)

const navLinks = [
    { label: 'Home', to: '/' },
    { label: 'Collection', to: '/collection' },
    { label: 'Experience', to: '/experience' },
    { label: 'Pricing', to: '/pricing' },
    { label: 'Blog', to: '/blogs' },
    { label: 'Contact', to: '/contact' }
]

onMounted(() => {
    window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
    window.removeEventListener('scroll', handleScroll)
})

const handleScroll = () => {
    scrolled.value = window.scrollY > 50
}
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
    transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
    opacity: 0;
}
</style>
