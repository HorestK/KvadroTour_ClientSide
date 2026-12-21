import NoImage from '../../../assets/no_image.jpg'
export default function PhotoSwapper({photoName = 'none'}){
    return (
        <div className='flex justify-center bg-white rounded-xl relative grow-1'>
            <img src={NoImage}
                 alt='image swaper'
                 className='object-cover  h-[52px]'
            />
            <div className='absolute inset-0 w-full h-full flex items-center justify-center'>
                <span className='text-xs text-[#4B5563] font-bold'>{photoName}</span>
            </div>
        </div>
    )
}