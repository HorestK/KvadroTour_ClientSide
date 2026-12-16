import {useState, useEffect} from 'react'
import useQueryParams from "../../../helpers/useQueryParams.js";

const typesOfSort = [
    'name_a_to_z',
    'name_z_to_a',
    'low_to_high',
    'high_to_low',
]
const viewsOfTypesOfSort = [
    'по алфавиту: А-Я',
    'по алфавиту: Я-А',
    'по цене: возрастание',
    'по цене: убывание',
]

export default function SortButton(){
    const [updateParams, searchParams] = useQueryParams()

    const sortByIdx = typesOfSort.indexOf( searchParams.get('sort_by') )
    const [orderNum, setOrderNum] = useState(sortByIdx > -1 ? sortByIdx : 0)

    const handleClick = () => {
        if(orderNum === typesOfSort.length - 1) {
            setOrderNum(0)
            updateParams({
                sort_by: typesOfSort[0]
            })
            return
        }
        setOrderNum(orderNum + 1)
        updateParams({
            sort_by: typesOfSort[orderNum + 1]
        })
    }

    return (
        <button type='button'
                onClick={handleClick}
                className='bg-white border border-[#F97316] rounded-lg px-3.5 py-2.5 flex items-center'>
            <span className='text-xs text-[#F97316]'>Сортировка {viewsOfTypesOfSort[orderNum]}</span>
        </button>
    )
}