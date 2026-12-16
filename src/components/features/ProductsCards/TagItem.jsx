export default function TagItem({title = 'Tag', className = ''}){
    return (
        <div className={`px-2.5 py-1 rounded-sm bg-[#1E3A2F] flex items-center w-fit ${className}`}>
            <span className='text-xs text-white font-bold'>{title}</span>
        </div>
    )
}