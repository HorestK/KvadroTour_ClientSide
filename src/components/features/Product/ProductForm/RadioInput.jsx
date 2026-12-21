export default function RadioInput({title = 'radio'}){
    return (
        <label role='radio'
               className='bg-white border border-[#E5E7EB] rounded-lg flex justify-between px-3 py-2.5'>
            <div className='flex gap-2'>
                <input type='radio' name='format'/>
                <span className='text-xs'>Свободный заезд по базовой трассе (2 часа)</span>
            </div>
            <span className='text-xs font-bold text-end'>Базовый тариф</span>
        </label>
    )
}