import Input from "../../ui/Input.jsx";
import SubmitButton from "../../ui/SubmitButton.jsx";
import DefaultButton from "../../ui/DefaultButton.jsx";
import SortButton from "./SortButton.jsx";
import {useState} from 'react'
import useQueryParams from "../../../helpers/useQueryParams.js";

export default function Search() {
    const [updateParams] = useQueryParams()
    const [name, setName] = useState()

    const handleChange = (e) => {
        setName(e.target.value)
    }
    const handleSubmit = (e) => {
        e.preventDefault()
        updateParams({name: name})
    }

    return (
        <form onSubmit={handleSubmit}
              className='flex flex-wrap gap-3 justify-start'>
            <Input className='min-w-[300px]'
                   onChange={handleChange}
                   placeholder='Поиск по модели или названию маршрута...'/>
            <SubmitButton className='px-4'>
                <span className='text-sm text-white font-bold'>Найти</span>
            </SubmitButton>
            <div className='w-full flex flex-wrap gap-2.5 lg:w-auto'>
                <DefaultButton>
                    <span className='text-xs text-[#374151]'>Бренд: Все</span>
                </DefaultButton>
                <DefaultButton>
                    <span className='text-xs text-[#374151]'>Сложность: Все</span>
                </DefaultButton>
            </div>
            <SortButton/>
        </form>
    )
}