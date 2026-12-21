export default function NoteContainer({title = 'title', children}){
    return (
        <div className='bg-white border border-[#E5E7EB] rounded-xl flex flex-col gap-2 p-3.5 pt-5'>
            <h3 className='text-base font-bold'>{title}</h3>
            {children}
        </div>
    )
}