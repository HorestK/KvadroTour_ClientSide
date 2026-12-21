import NoImage from "../../../assets/no_image.jpg";
import PhotoSwapper from "./PhotoSwapper.jsx";

export default function Photos({photos, className = ''}){
    const mainPhoto = photos?.find( (p) => p.isMain )?.path || NoImage
    const otherPhotos = photos?.filter( (p) => !p.isMain )

    return (
        <div className={`flex flex-col gap-2.5 ${className}`}>
            <img src={mainPhoto}
                 alt='Product photo'
                 className='object-fill rounded-xl h-[220px]'
            />
            <div className='grid grid-cols-2 gap-2 md:flex'>
                {otherPhotos?.map( (p, idx) => <PhotoSwapper key={idx} photoName='' photo={p?.path}/> )}
            </div>
        </div>
    )
}