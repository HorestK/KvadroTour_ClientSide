export default function DefaultButton({children, className = ''}){
    return (
        <button type='button'
                className={`border 
                            border-[#D1D5DB] 
                            rounded-[10px] 
                            px-4 
                            py-2.5 
                            flex 
                            justify-center 
                            items-center 
                            ${className}`
        }
        >
            {children}
        </button>
    )
}