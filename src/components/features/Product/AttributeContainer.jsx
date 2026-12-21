export default function AttributeContainer({name = 'name', value = 'value', className = ''}){
    return (
        <div className='flex justify-between'>
            <span className='text-xs text-[#4B5563]'>{name}</span>
            <span className='text-xs font-bold'>{value}</span>
        </div>
    )
}