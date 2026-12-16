import CategoryItem from "../features/Catalog/CategoryItem.jsx";
import Search from "../features/Catalog/Search.jsx";
import VehicleCard from "../features/GoodsCards/VehicleCard.jsx";
import RouteCard from "../features/GoodsCards/RouteCard.jsx";
import Pagination from "../ui/Pagination.jsx";
import Container from "./Container.jsx";
import {useCatalogStore} from "../../stores/catalogStore.js";
import {useEffect} from 'react'
import {useSearchParams} from "react-router-dom";
import CategoryParamDestroyer from "../features/Catalog/CategoryParamDestroyer.jsx";

export default function CatalogSection(){
    const {
        getProducts,
        products,
        productsMeta,
        productsLinks,
        getCategories,
        categories,
    } = useCatalogStore()

    const [searchParams, setSearchParams] = useSearchParams()

    useEffect(() => {
        getProducts(Array.from(searchParams.entries()))
    }, [searchParams.toString()]);

    useEffect(() => {
        getCategories()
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
                    <CategoryParamDestroyer/>
                    {categories.map( (c, idx) => <CategoryItem key={idx} category={c}/> )}
                </div>
                <Search/>
                <div className='flex flex-col md:grid md: grid-cols-2 md: gap-5 lg:grid-cols-3'>
                    {products.map( (p, idx) => p?.brand
                        ? <VehicleCard key={idx} vehicle={p}/>
                        : <RouteCard key={idx} route={p}/>
                    )}
                </div>
                <Pagination/>
            </Container>
        </section>
    )
}