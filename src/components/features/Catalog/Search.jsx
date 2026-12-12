import Input from "../../ui/Input.jsx";
import SubmitButton from "../../ui/SubmitButton.jsx";
import DefaultButton from "../../ui/DefaultButton.jsx";
import SortButton from "./SortButton.jsx";

export default function Search(){
    return (
        <form className='flex flex-wrap gap-3 justify-start'>
            <Input className='min-w-[300px]'
                   placeholder='Поиск по модели или названию маршрута...'/>
            <SubmitButton className='px-4'>
                <span className='text-sm text-white font-bold'>Найти</span>
            </SubmitButton>
            <div className='w-full flex flex-wrap gap-2.5 lg:w-auto'>
                <DefaultButton className='flex items-center'>
                    <span className='text-xs text-[#374151] mr-1.5'>Цена: до 4 500 ₽/ч</span>
                </DefaultButton>
                <DefaultButton>
                    <span className='text-xs text-[#374151]'>Бренд: Все</span>
                </DefaultButton>
                <DefaultButton>
                    <span className='text-xs text-[#374151]'>Объём: от 500 см³</span>
                </DefaultButton>
                <DefaultButton>
                    <span className='text-xs text-[#374151]'>Сложность: Средняя</span>
                </DefaultButton>
            </div>
            <SortButton/>
        </form>
    )
}