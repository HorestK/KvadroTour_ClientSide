import {ChevronLeft, ChevronRight} from 'lucide-react'
import {useCatalogStore} from "../../stores/catalogStore.js";
import {Link} from "react-router-dom";

export default function Pagination(){
    const {
        productsMeta,
        productsLinks,
    } = useCatalogStore()

    const page = productsMeta.current_page
    const lastPage = productsMeta.last_page

    return page === lastPage ||
        <div className='w-full flex justify-center'>
            <div className='flex border border-[#D1D5DB] rounded-xl p-1.5 w-fit'>
                {page > 1 ?
                    <Link to={productsLinks.prev}
                          className='size-9 flex items-center justify-center border border-[#D1D5DB] rounded-sm'
                    >
                        <ChevronLeft className='size-4'/>
                    </Link>
                    :
                    <Link to={productsLinks.prev}
                          className='size-9 hidden items-center justify-center border border-[#D1D5DB] rounded-sm'
                    >
                        <ChevronLeft className='size-4'/>
                    </Link>
                }
                <div className='px-3 flex items-center'>
                    <span className='text-xs'>
                        {page + '/' + lastPage}
                    </span>
                </div>
                {page < lastPage ?
                    <Link to={productsLinks.next}
                          className='size-9 flex items-center justify-center border border-[#D1D5DB] rounded-sm'
                    >
                        <ChevronRight className='size-4'/>
                    </Link>
                    :
                    <Link to={productsLinks.next}
                          className='size-9 hidden items-center justify-center border border-[#D1D5DB] rounded-sm'
                    >
                        <ChevronRight className='size-4'/>
                    </Link>
                }
            </div>
        </div>
}