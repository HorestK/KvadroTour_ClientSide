import {create} from 'zustand'
import axios from 'axios'

export const useCatalogStore
    = create( (set, get) => ({
    products: [],
    productsMeta: [],
    productsLinks: [],

    setProducts: newProducts => set( () => ({products: newProducts}) ),
    setProductsMeta: newProductsMeta => set( () => ({productsMeta: newProductsMeta}) ),
    setProductsLinks: newProductsLinks => set( () => ({productsLinks: newProductsLinks}) ),

    getProducts: async (page) => {
        const res = await axios.get(`http://localhost:8000/api/catalog?page=${page}`)

        get().setProducts(res.data.data)
        get().setProductsMeta(res.data.meta)
        get().setProductsLinks(res.data.links)
    }
}))