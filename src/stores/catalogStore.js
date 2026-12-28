import {create} from 'zustand'
import axios from '../api/axios.js'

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
        const queryParams = Object.fromEntries(params);

        const res = await axios.get('/api/catalog', {
            params: queryParams
        });

        get().setProducts(res.data.data)
        get().setProductsMeta(res.data.meta)
        get().setProductsLinks(res.data.links)
    },

    getVehicleCategories: async () => {
        const res = await axios.get('/api/categories/vehicle')
        get().setVehicleCategories(res.data.data)
    },

    getRouteCategories: async () => {
        const res = await axios.get('/api/categories/route')
        get().setRouteCategories(res.data.data)
    },

    getBrands: async () => {
        const res = await axios.get('/api/brands')
        get().setBrands(res.data.data)
    },

    getDifficulties: async () => {
        const res = await axios.get('/api/difficulties')
        get().setDifficulties(res.data.data)
    }
}))