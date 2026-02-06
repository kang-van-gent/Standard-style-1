import gsap from 'gsap'

export const useGsap = () => {
    const fadeInUp = (element: HTMLElement, delay: number = 0) => {
        gsap.fromTo(
            element,
            { opacity: 0, y: 30 },
            { opacity: 1, y: 0, duration: 0.8, delay, ease: 'power3.out' }
        )
    }

    const fadeInLeft = (element: HTMLElement, delay: number = 0) => {
        gsap.fromTo(
            element,
            { opacity: 0, x: -30 },
            { opacity: 1, x: 0, duration: 0.8, delay, ease: 'power3.out' }
        )
    }

    const fadeInRight = (element: HTMLElement, delay: number = 0) => {
        gsap.fromTo(
            element,
            { opacity: 0, x: 30 },
            { opacity: 1, x: 0, duration: 0.8, delay, ease: 'power3.out' }
        )
    }

    const staggerFadeIn = (selector: string, staggerDelay: number = 0.1) => {
        gsap.fromTo(
            selector,
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.6, stagger: staggerDelay, ease: 'power2.out' }
        )
    }

    const scaleIn = (element: HTMLElement, delay: number = 0) => {
        gsap.fromTo(
            element,
            { opacity: 0, scale: 0.9 },
            { opacity: 1, scale: 1, duration: 0.6, delay, ease: 'back.out(1.7)' }
        )
    }

    return {
        fadeInUp,
        fadeInLeft,
        fadeInRight,
        staggerFadeIn,
        scaleIn
    }
}
