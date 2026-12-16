import {create} from 'zustand'
import axios from 'axios'

export const useCatalogStore
    = create( (set, get) => ({
    products: [],
    productsMeta: [],
    productsLinks: [],
    vehicleCategories: [],
    routeCategories: [],
    brands: [],
    difficulties: [],

    setProducts: newProducts => set( () => ({products: newProducts}) ),
    setProductsMeta: newProductsMeta => set( () => ({productsMeta: newProductsMeta}) ),
    setProductsLinks: newProductsLinks => set( () => ({productsLinks: newProductsLinks}) ),

    setVehicleCategories: newCategories => set( () => ({vehicleCategories: newCategories}) ),
    setRouteCategories: newCategories => set( () => ({routeCategories: newCategories}) ),

    setBrands: newBrands => set( () => ({brands: newBrands}) ),
    setDifficulties: newDifficulties => set( () => ({difficulties: newDifficulties}) ),

    getProducts: async (params) => {
        const url = new URL('http://localhost:8000/api/catalog')
        params.map( p => url.searchParams.set(p[0], p[1]) )
        const res = await axios.get(url)

        get().setProducts(res.data.data)
        get().setProductsMeta(res.data.meta)
        get().setProductsLinks(res.data.links)
    },

    getVehicleCategories: async () => {
        const res = await axios.get('http://localhost:8000/api/categories/vehicle')
        get().setVehicleCategories(res.data.data)
    },

    getRouteCategories: async () => {
        const res = await axios.get('http://localhost:8000/api/categories/route')
        get().setRouteCategories(res.data.data)
    },

    getBrands: async () => {
        const res = await axios.get('http://localhost:8000/api/brands')
        get().setBrands(res.data.data)
    },

    getDifficulties: async () => {
        const res = await axios.get('http://localhost:8000/api/difficulties')
        get().setDifficulties(res.data.data)
    }
}))