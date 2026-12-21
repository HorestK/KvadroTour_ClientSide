import {Star} from 'lucide-react'

export default function ReviewItem({className = ''}){
    return (
        <div className={`bg-white border border-[#E5E7EB] rounded-xl p-6 flex flex-col gap-2 shrink-0 ${className}`}>
            <div className='flex justify-between'>
                <span className='text-base font-bold'>Алексей К.</span>
                <div className='flex'>
                    <Star className='size-3.5' fill='#F97316' color='#F97316'/>
                    <Star className='size-3.5' fill='#F97316' color='#F97316'/>
                    <Star className='size-3.5' fill='#F97316' color='#F97316'/>
                    <Star className='size-3.5' fill='#F97316' color='#F97316'/>
                    <Star className='size-3.5' fill='#F97316' color='#F97316'/>
                </div>
            </div>
            <p className='text-xs text-[#374151]'>
                Брали два CFMOTO CFORCE 600 на 2 часа.
                Удобно, что на сайте сразу видно свободное время
                и не пришлось созваниваться. Техника чистая и
                обслуженная.
            </p>
            <span className='text-xs text-[#6B7280]'>
                    Модель: CFMOTO CFORCE 600 EPS • 10 мая
                </span>
        </div>
    )
}