import CategoryItem from "../features/Catalog/CategoryItem.jsx";
import Search from "../features/Catalog/Search.jsx";

export default function Catalog(){
    return (
        <section className='bg-[#F7F8FA] border-y border-[#E5E7EB] px-4 pt-8 flex flex-col gap-4'>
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
        </section>
    )
}