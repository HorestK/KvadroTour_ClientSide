import useQueryParams from "../../../helpers/useQueryParams.js";

export default function CategoryItem({category}){
    const [updateParams] = useQueryParams()

    const handleClick = () => {
        updateParams({
            category: category.url
        })
    }

    return (
        <button type='button'
                onClick={handleClick}
                className='bg-white border border-[#E5E7EB] rounded-full px-4 py-1.5 flex items-center'>
            <span className='text-xs text-[#4B5563]'>{category.name}</span>
        </button>
    )
}