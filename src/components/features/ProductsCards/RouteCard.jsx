import NoImage from '../../../assets/no_image.jpg'
import CardAttributes from "./CardAttributes.jsx";
import Attribute from "./Attribute.jsx";
import TagItem from "./TagItem.jsx";
import RaitingBar from "./RaitingBar.jsx";
import {Link, generatePath} from "react-router";

export default function RouteCard({route}) {
    const mainPhotoHandle = () => {
        return route?.photos ? route.photos.find( p => p?.isMain === true).path : NoImage
    }

    return (
        <div className='bg-white border border-[#E5E7EB] rounded-xl'>
            <div className='relative'>
                <img src={mainPhotoHandle()}
                     alt='vehicle'
                     className='object-cover rounded-t-xl w-full md:max-h-[175px]'
                />
                <div className='absolute inset-0 p-4 flex flex-col gap-[30%]'>
                    <TagItem/>
                    <RaitingBar/>
                </div>
            </div>
            <div className='flex flex-col gap-2.5 px-4 py-2.5'>
                <span className='text-xs text-[#6B7280]'>
                    {`Сложность: ${route.difficulty.name}` + ' • ' + route.category.name}
                </span>
                <h3 className='text-base font-bold'>{route.name.toUpperCase()}</h3>
                <CardAttributes>
                    {route.attributes.map( a => <Attribute key={a.id} name={a.name} value={a.value}/> )}
                </CardAttributes>
                <div className='flex justify-between items-center border-t border-[#F3F4F6] pt-1.5'>
                    <div>
                        <span className='text-xs text-[#6B7280] mr-1'>от</span>
                        <span className='text-lg font-bold'>{route.pricePerHour + ' ₽'}</span>
                        <span className='text-xs text-[#6B7280]'>/ час</span>
                    </div>
                    <Link to={generatePath('/routes/:id', {id: route.id})}
                          className='bg-[#F97316] px-3.5 py-2.5 rounded-lg flex items-center'>
                        <span className='text-xs text-white'>Записаться</span>
                    </Link>
                </div>
            </div>
        </div>
    )
}