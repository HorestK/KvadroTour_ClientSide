export default function Input({className = '', ...props}){
    return (
        <input type='text'
               className={`bg-white 
                           border 
                           border-[#D1D5DB] 
                           rounded-lg 
                           px-3.5 
                           py-2.5 
                           text-xs 
                           text-[#9CA3AF] 
                           ${className}
                         `}
               {...props}
        />
    )
}