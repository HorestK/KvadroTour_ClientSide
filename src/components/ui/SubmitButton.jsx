export default function SubmitButton({children, className = ''}){
    return (
        <button type='submit'
                className={`bg-[#F97316] justify-center items-center py-2.5 rounded-lg ${className}`}
        >
            {children}
        </button>
    )
}