export default function CategoryItem({title = 'nan'}){
    return (
        <div className='bg-white border border-[#E5E7EB] rounded-full px-4 py-1.5 flex items-center'>
            <span className='text-xs text-[#4B5563]'>{title}</span>
        </div>
    )
}