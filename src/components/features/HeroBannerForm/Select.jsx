import {ChevronDown, ChevronUp} from 'lucide-react'
import {useState} from 'react'

export default function Select({title, children}) {
    const [isClicked, setIsClicked] = useState(false)

    return (
        <div className='bg-white px-3.5 py-2.5 border border-[#E5E7EB] rounded-xl lg:grow-1'>
            <label className='flex flex-col'
                   onMouseDown={() => setIsClicked(!isClicked)}
                   onChange={() => setIsClicked(false)}
                   onBlur={() => setIsClicked(false)}
            >
                <span className='text-xs text-[#6B7280] font-bold'>{title}</span>
                <div className='w-full relative flex items-center'>
                    <select className='text-sm font-bold appearance-none w-full'>
                        {children}
                    </select>
                    <span className='absolute right-0 flex pointer-events-none'>
                        {isClicked
                            ? <ChevronUp className='size-3.5'/>
                            : <ChevronDown className='size-3.5'/>
                        }
                    </span>
                </div>
            </label>
        </div>
    )
}