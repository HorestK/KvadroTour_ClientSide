export default function Attribute({attributeName = 'name', attributeValue = 'value'}){
    return (
        <div className='flex flex-col'>
            <span className='text-xs text-[#6B7280]'>{attributeName}</span>
            <span className='text-xs font-bold'>{attributeValue}</span>
        </div>
    )
}