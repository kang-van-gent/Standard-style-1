export const useStrapi = () => {
    const config = useRuntimeConfig()
    const strapiUrl = config.public.strapiUrl

    const getMediaUrl = (media: any) => {
        if (!media) return ''
        
        // Strapi v5 format - media can be directly an object with url
        // or nested in data.attributes
        let url = ''
        
        if (typeof media === 'string') {
            url = media
        } else if (media.url) {
            url = media.url
        } else if (media.data?.attributes?.url) {
            url = media.data.attributes.url
        } else if (media.attributes?.url) {
            url = media.attributes.url
        }
        
        if (!url) return ''
        
        // If URL is already absolute, return it
        if (url.startsWith('http')) return url
        
        // Otherwise, prepend Strapi URL
        return `${strapiUrl}${url}`
    }

    const fetchHome = async () => {
        const { data, error } = await useFetch<any>(`${strapiUrl}/api/home`, {
            query: {
                populate: '*'
            }
        })

        if (error.value) {
            console.error('Error fetching home data:', error.value)
            return null
        }

        return data.value?.data
    }

    const fetchCollection = async () => {
        const { data, error } = await useFetch<any>(`${strapiUrl}/api/collecction`, {
            query: {
                populate: '*'
            }
        })

        if (error.value) {
            console.error('Error fetching collection data:', error.value)
            return null
        }

        return data.value?.data
    }

    const fetchBlogs = async (filters?: { category?: string; featured?: boolean }) => {
        const query: any = {
            populate: '*',
            sort: 'publishedDate:desc'
        }

        if (filters?.category && filters.category !== 'All') {
            query['filters[category][name][$eq]'] = filters.category
        }

        if (filters?.featured) {
            query['filters[isFeatured][$eq]'] = true
        }

        console.log('fetchBlogs query:', query)

        const { data, error } = await useFetch<any>(`${strapiUrl}/api/blogs`, {
            query
        })

        console.log('fetchBlogs response:', data.value)

        if (error.value) {
            console.error('Error fetching blogs:', error.value)
            return []
        }

        return data.value?.data || []
    }

    const fetchBlogBySlug = async (slug: string) => {
        console.log('fetchBlogBySlug called with slug:', slug)
        console.log('API URL:', `${strapiUrl}/api/blogs?filters[slug][$eq]=${slug}&populate=*`)
        
        const { data, error } = await useFetch<any>(`${strapiUrl}/api/blogs`, {
            query: {
                'filters[slug][$eq]': slug,
                populate: '*'
            }
        })

        console.log('API Response data:', data.value)
        console.log('API Response error:', error.value)

        if (error.value) {
            console.error('Error fetching blog:', error.value)
            return null
        }

        const blogs = data.value?.data || []
        console.log('Blogs array:', blogs)
        return blogs[0] || null
    }

    const fetchBlogCategories = async () => {
        const { data, error } = await useFetch<any>(`${strapiUrl}/api/blog-categories`, {
            query: {
                sort: 'name:asc',
                populate: '*'
            }
        })

        if (error.value) {
            console.error('Error fetching blog categories:', error.value)
            return []
        }

        return data.value?.data || []
    }

    const fetchBlogSettings = async () => {
        try {
            const { data, error } = await useFetch<any>(`${strapiUrl}/api/blog-setting`, {
                query: {
                    populate: '*'
                }
            })

            if (error.value) {
                console.error('Error fetching blog settings:', error.value)
                return null
            }

            return data.value?.data || null
        } catch (e) {
            console.error('Blog settings not configured:', e)
            return null
        }
    }

    const fetchAuthors = async () => {
        const { data, error } = await useFetch<any>(`${strapiUrl}/api/authors`, {
            query: {
                populate: ['avatar']
            }
        })

        if (error.value) {
            console.error('Error fetching authors:', error.value)
            return []
        }

        return data.value?.data || []
    }

    return {
        strapiUrl,
        getMediaUrl,
        fetchHome,
        fetchCollection,
        fetchBlogs,
        fetchBlogBySlug,
        fetchBlogCategories,
        fetchBlogSettings,
        fetchAuthors
    }
}
