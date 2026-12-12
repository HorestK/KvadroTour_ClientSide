import CategoryItem from "../features/Catalog/CategoryItem.jsx";
import Search from "../features/Catalog/Search.jsx";
import VehicleCard from "../features/GoodsCards/VehicleCard.jsx";
import RouteCard from "../features/GoodsCards/RouteCard.jsx";
import Pagination from "../ui/Pagination.jsx";
import Container from "./Container.jsx";

export default function CatalogSection(){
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
                    <CategoryItem/>
                    <CategoryItem/>
                    <CategoryItem/>
                    <CategoryItem/>
                    <CategoryItem/>
                    <CategoryItem/>
                    <CategoryItem/>
                    <CategoryItem/>
                    <CategoryItem/>
                    <CategoryItem/>
                </div>
                <Search/>
                <div className='flex flex-col md:grid md: grid-cols-2 md: gap-5 lg:grid-cols-3'>
                    <VehicleCard/>
                    <VehicleCard/>
                    <VehicleCard/>
                    <VehicleCard/>
                    <VehicleCard/>
                    <RouteCard/>
                </div>
                <Pagination/>
            </Container>
        </section>
    )
}