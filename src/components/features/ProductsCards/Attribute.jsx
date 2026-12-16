export default function Attribute({name = 'name', value = 'value'}){
    return (
        <div className='flex flex-col'>
            <span className='text-xs text-[#6B7280]'>{name}</span>
            <span className='text-xs font-bold'>{value}</span>
        </div>
    )
}