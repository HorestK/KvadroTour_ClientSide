export default function Input({title, ...props}){
    return (
        <div className='bg-white px-3.5 py-2.5 border border-[#E5E7EB] rounded-xl lg:grow-1'>
            <label className='flex flex-col'>
                <span className='text-xs text-[#6B7280] font-bold'>{title}</span>
                <input className='text-sm font-bold'
                       {...props}
                />
            </label>
        </div>
    )
}