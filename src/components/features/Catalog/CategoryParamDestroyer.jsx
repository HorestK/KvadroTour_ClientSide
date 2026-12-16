import useQueryParams from "../../../helpers/useQueryParams.js";

export default function CategoryParamDestroyer(){
    const [updateParams] = useQueryParams()

    const handleClick = () => {
        updateParams({
            category: null,
        })
    }

    return (
        <button type='button'
                className='bg-white border border-[#E5E7EB] rounded-full px-4 py-1.5 flex items-center'
                onClick={handleClick}
        >
            <span className='text-xs text-[#4B5563]'>Все</span>
        </button>
    )
}