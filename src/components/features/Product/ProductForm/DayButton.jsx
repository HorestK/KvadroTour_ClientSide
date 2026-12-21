export default function DayButton({numOfDay = 0}){
    return (
        <button className='border
                           border-[#E5E7EB]
                           rounded-lg
                           flex
                           items-center
                           justify-center
                           h-[37px]
                           w-[40px]
                           md:w-full
                           '>
            <span className='text-xs font-bold'>{numOfDay}</span>
        </button>
    )
}