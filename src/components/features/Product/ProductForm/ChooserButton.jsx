export default function ChooserButton({value = ''}){
    return (
        <button type='submit'
                className='border border-[#E5E7EB] rounded-lg flex justify-center items-center py-2.5'
        >
            <span className='text-xs text-[#4B5563] font-bold'>{value}</span>
        </button>
    )
}