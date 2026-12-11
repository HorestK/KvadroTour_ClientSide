export default function Button({className = '', children}){
    return (
        <button type='button'
                className={`bg-[#F97316] px-3.5 py-2.5 rounded-lg flex items-center ${className}`}
        >
            {children}
        </button>
    )
}