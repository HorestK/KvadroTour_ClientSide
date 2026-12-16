import {ChevronLeft, ChevronRight} from 'lucide-react'
import {useCatalogStore} from "../../stores/catalogStore.js";
import useQueryParams from "../../helpers/useQueryParams.js";

export default function Pagination(){
    const {
        productsMeta,
    } = useCatalogStore()

    const [updateParams] = useQueryParams()

    const page = productsMeta.current_page
    const lastPage = productsMeta.last_page

    const handleClickNext = () => {
        updateParams({
            page: page + 1
        })
    }

    const handleClickPrev = () => {
        updateParams({
            page: page - 1
        })
    }

    return (
        <div className='w-full flex justify-center'>
            <div className='flex border border-[#D1D5DB] rounded-xl p-1.5 w-fit'>
                {page > 1 ?
                    <button type='button'
                            onClick={handleClickPrev}
                            className='size-9 flex items-center justify-center border border-[#D1D5DB] rounded-sm'
                    >
                        <ChevronLeft className='size-4'/>
                    </button>
                    :
                    <button type='button'
                            className='size-9 hidden items-center justify-center border border-[#D1D5DB] rounded-sm'
                    >
                        <ChevronLeft className='size-4'/>
                    </button>
                }
                <div className='px-3 flex items-center'>
                    <span className='text-xs'>
                        {page + '/' + lastPage}
                    </span>
                </div>
                {page < lastPage ?
                    <button type='button'
                            onClick={handleClickNext}
                            className='size-9 flex items-center justify-center border border-[#D1D5DB] rounded-sm'
                    >
                        <ChevronRight className='size-4'/>
                    </button>
                    :
                    <button type='button'
                            className='size-9 hidden items-center justify-center border border-[#D1D5DB] rounded-sm'
                    >
                        <ChevronRight className='size-4'/>
                    </button>
                }
            </div>
        </div>
    )
}