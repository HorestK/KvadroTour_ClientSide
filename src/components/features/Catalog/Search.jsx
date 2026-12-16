import Input from "../../ui/Input.jsx";
import SubmitButton from "../../ui/SubmitButton.jsx";
import SortButton from "./SortButton.jsx";
import {useState, useEffect} from 'react'
import useQueryParams from "../../../helpers/useQueryParams.js";
import {useCatalogStore} from "../../../stores/catalogStore.js";
import Label from "./Label.jsx";

export default function Search() {
    const [updateParams] = useQueryParams()
    const [name, setName] = useState()
    const {
        getBrands,
        getDifficulties,
        brands,
        difficulties,
    } = useCatalogStore()

    const handleInputChange = (e) => {
        setName(e.target.value)
    }
    const handleSelectChange = (e) => {
        const name = e.target.name
        const value = e.target.value
        const id = e.target.id

        if(value === '') {
            updateParams({
                [name]: null,
                'object_name': null,
            })
            return
        }

        updateParams({
            [name]: value,
            'object_name': id
        })
    }
    const handleSubmit = (e) => {
        e.preventDefault()
        updateParams({name: name})
    }

    useEffect(() => {
        getBrands()
        getDifficulties()
    }, []);

    return (
        <form onSubmit={handleSubmit}
              className='flex flex-wrap gap-3 justify-start'>
            <Input className='min-w-[300px]'
                   onChange={handleInputChange}
                   placeholder='Поиск по модели или названию маршрута...'/>
            <SubmitButton className='px-4'>
                <span className='text-sm text-white font-bold'>Найти</span>
            </SubmitButton>
            <div className='w-full flex flex-wrap gap-2.5 lg:w-auto'>
                <Label>
                    <span className='text-xs text-[#374151]'>Бренд:</span>
                    <select name='brand'
                            id='vehicle'
                            onChange={handleSelectChange}
                            className='text-xs text-[#374151] left-0 w-full'>
                        <option value=''>Все</option>
                        {brands.map( (b) => <option key={b.url} value={b.url}>{b.name}</option> )}
                    </select>
                </Label>
                <Label>
                    <span className='text-xs text-[#374151] text-nowrap'>Сложность маршрута:</span>
                    <select name='difficulty'
                            id='route'
                            onChange={handleSelectChange}
                            className='text-xs text-[#374151] left-0 w-full'>
                        <option value=''>Все</option>
                        {difficulties.map( (d) => <option key={d.url} value={d.url}>{d.name}</option> )}
                    </select>
                </Label>
            </div>
            <SortButton/>
        </form>
    )
}