import NoImage from "../../../assets/no_image.jpg";
import PhotoSwapper from "./PhotoSwapper.jsx";

export default function Photos({photos, className = ''}){
    const mainPhoto = photos?.find( (p) => p.isMain )?.path || NoImage
    const otherPhotos = photos?.filter( (p) => !p.isMain )

    return (
        <div className={`flex flex-col gap-2.5 ${className}`}>
            <div className='aspect-[4/3] w-full flex justify-center bg-white'>
                <img src={mainPhoto}
                     alt='Product photo'
                     className='object-cover w-full h-full rounded-xl'
                />
            </div>
            <div className='grid grid-cols-2 gap-2 md:flex'>
                {otherPhotos?.map((p, idx) => <PhotoSwapper key={idx} photoName='' photo={p?.path}/> )}
            </div>
        </div>
    )
}