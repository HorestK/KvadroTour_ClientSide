export default function InputContainer({children, className=''}){
    return (
        <div className={`flex flex-col gap-2 w-fit ${className}`}>
            {children}
        </div>
    )
}