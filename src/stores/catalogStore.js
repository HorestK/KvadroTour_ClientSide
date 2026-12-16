import {create} from 'zustand'
import axios from 'axios'

export const useCatalogStore
    = create( (set, get) => ({
    products: [],
    productsMeta: [],
    productsLinks: [],
    categories: [],

    setProducts: newProducts => set( () => ({products: newProducts}) ),
    setProductsMeta: newProductsMeta => set( () => ({productsMeta: newProductsMeta}) ),
    setProductsLinks: newProductsLinks => set( () => ({productsLinks: newProductsLinks}) ),

    setCategories: newCategories => set( () => ({categories: newCategories}) ),

    getProducts: async (params) => {
        const url = new URL('http://localhost:8000/api/catalog?page=1&sort_by=name_a_to_z')
        params.map( p => url.searchParams.set(p[0], p[1]) )
        const res = await axios.get(url)

        get().setProducts(res.data.data)
        get().setProductsMeta(res.data.meta)
        get().setProductsLinks(res.data.links)
    },

    getCategories: async () => {
        const res = await axios.get('http://localhost:8000/api/categories')
        get().setCategories(res.data.data)
    }
}))