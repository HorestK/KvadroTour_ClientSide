export default function Label({children, className = ''}){
    return (
        <label className={`border 
                            border-[#D1D5DB] 
                            rounded-xl
                            px-4 
                            py-2.5 
                            flex 
                            justify-center 
                            items-center
                            ${className}
                            `}>
            {children}
        </label>
    )
}