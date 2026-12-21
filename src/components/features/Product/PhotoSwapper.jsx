import NoImage from '../../../assets/no_image.jpg'
export default function PhotoSwapper({photoName = 'none', photo}){
    const currentPhoto = photo ? photo : NoImage

    return (
        <div className='flex justify-center bg-white rounded-xl relative grow-1'>
            <img src={currentPhoto}
                 alt='image swaper'
                 className='object-fill grow-1 rounded-lg  h-[52px]'
            />
            <div className='absolute inset-0 w-full h-full flex items-center justify-center'>
                <span className='text-xs text-[#4B5563] font-bold'>{photoName}</span>
            </div>
        </div>
    )
}