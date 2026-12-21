import NoImage from "../../../assets/no_image.jpg";
import PhotoSwapper from "./PhotoSwapper.jsx";

export default function Photos({className = ''}){
    return (
        <div className={`flex flex-col gap-2.5 ${className}`}>
            <img src={NoImage}
                 alt='Product photo'
                 className='object-fill rounded-xl h-[220px]'
            />
            <div className='grid grid-cols-2 gap-2 md:flex'>
                <PhotoSwapper/>
                <PhotoSwapper/>
                <PhotoSwapper/>
                <PhotoSwapper/>
            </div>
        </div>
    )
}