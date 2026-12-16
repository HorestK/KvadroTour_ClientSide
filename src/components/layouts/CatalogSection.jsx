import CategoryItem from "../features/Catalog/CategoryItem.jsx";
import Search from "../features/Catalog/Search.jsx";
import VehicleCard from "../features/ProductsCards/VehicleCard.jsx";
import RouteCard from "../features/ProductsCards/RouteCard.jsx";
import Pagination from "../ui/Pagination.jsx";
import Container from "./Container.jsx";
import {useCatalogStore} from "../../stores/catalogStore.js";
import {useEffect} from 'react'
import {useSearchParams} from "react-router-dom";
import CategoryParamDestroyer from "../features/Catalog/CategoryParamDestroyer.jsx";

const DEFAULT_PARAMS = {
    page: '1',
    sort_by: 'name_a_to_z'
}

export default function CatalogSection(){
    const {
        getProducts,
        products,
        getVehicleCategories,
        getRouteCategories,
        vehicleCategories,
        routeCategories,
    } = useCatalogStore()

    const [searchParams, setSearchParams] = useSearchParams()
    const stringParams = searchParams.toString()

    useEffect(() => {
        const next = new URLSearchParams(searchParams)
        let hasDefaultsMissing = false

        Object.entries(DEFAULT_PARAMS).forEach( ([key, value]) => {
            if( !next.has(key) ) {
                next.set(key, value)
                hasDefaultsMissing = true
            }
        } )

        if(hasDefaultsMissing) {
            setSearchParams(next, { replace: true })
            return
        }

        getProducts(Array.from( next.entries() ))
    }, [stringParams, setSearchParams]);

    useEffect(() => {
        getVehicleCategories()
        getRouteCategories()
    }, []);

    return (
        <section className='bg-[#F7F8FA] border-y border-[#E5E7EB] pt-8 pb-4'>
            <Container className='flex flex-col gap-4'>
                <div>
                    <h2 className='text-2xl font-bold mb-1.5'>Автопарк и готовые маршруты</h2>
                    <p className='text-sm text-[#6B7280]'>
                        Сравните технические характеристики, условия
                        допуска и актуальную стоимость аренды
                    </p>
                </div>
                <div className='flex flex-wrap gap-2'>
                    <h3 className='text-xl font-bold mb-1.5 w-full'>Категории квадроциклов</h3>
                    <div className='flex flex-wrap gap-2'>
                        <CategoryParamDestroyer/>
                        {vehicleCategories.map(c => <CategoryItem key={c.id} category={c}/>)}
                    </div>
                    <h3 className='text-xl font-bold mb-1.5 w-full'>Категории маршрутов</h3>
                    <div className='flex flex-wrap gap-2'>
                        <CategoryParamDestroyer/>
                        {routeCategories.map(c => <CategoryItem key={c.id} category={c}/>)}
                    </div>
                </div>
                <Search/>
                <div className='flex flex-col md:grid md: grid-cols-2 md: gap-5 lg:grid-cols-3'>
                    {products.map((p, idx) => p?.brand
                        ? <VehicleCard key={idx} vehicle={p}/>
                        : <RouteCard key={idx} route={p}/>
                    )}
                </div>
                <Pagination/>
            </Container>
        </section>
    )
}