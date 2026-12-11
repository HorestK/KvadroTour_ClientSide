import DefaultButton from "./DefaultButton.jsx";
import {ChevronRight, ChevronLeft} from 'lucide-react'

export default function Pagination(){
    return (
        <div className='w-full flex justify-center'>
            <div className='flex border border-[#D1D5DB] rounded-xl p-1.5 w-fit'>
                <button type='button'
                        className='size-9 flex items-center justify-center border border-[#D1D5DB] rounded-sm'
                >
                    <ChevronLeft className='size-4'/>
                </button>
                <div className='px-3 flex items-center'>
                    <span className='text-xs'>1/4</span>
                </div>
                <button type='button'
                        className='size-9 flex items-center justify-center border border-[#D1D5DB] rounded-sm'
                >
                    <ChevronRight className='size-4'/>
                </button>
            </div>
        </div>
    )
}