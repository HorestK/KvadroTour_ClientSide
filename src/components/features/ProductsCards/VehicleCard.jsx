import NoImage from '../../../assets/no_image.jpg'
import CardAttributes from "./CardAttributes.jsx";
import Attribute from "./Attribute.jsx";
import TagItem from "./TagItem.jsx";
import RaitingBar from "./RaitingBar.jsx";
import {generatePath, Link} from 'react-router';

export default function VehicleCard({vehicle}) {
    const mainPhotoHandle = () => {
        return vehicle?.photos ? vehicle.photos.find( p => p.isMain === true).path : NoImage
    }

    return (
        <div className='bg-white border border-[#E5E7EB] rounded-xl'>
            <div className='relative'>
                <div className='flex justify-center aspect-[4/3] p-6 rounded-t-xl h-[220px] w-full'>
                    <img src={mainPhotoHandle()}
                         alt='vehicle'
                         className='object-contain w-full h-full'
                    />
                </div>
                <div className='absolute inset-0 p-4 flex flex-col gap-[30%]'>
                    <TagItem/>
                    <RaitingBar/>
                </div>
            </div>
            <div className='flex flex-col gap-2.5 px-4 py-2.5'>
                <span className='text-xs text-[#6B7280]'>
                    {vehicle.category.name + ' • ' + vehicle.brand.name}
                </span>
                <h3 className='text-base font-bold'>
                    {vehicle.name}
                </h3>
                <CardAttributes>
                    {vehicle.attributes.map( a => <Attribute key={a.id} name={a.name} value={a.value}/> )}
                    <Attribute name='Залог' value={vehicle.deposit + ' ₽'}/>
                </CardAttributes>
                <div className='flex justify-between items-center border-t border-[#F3F4F6] pt-1.5'>
                    <div>
                        <span className='text-lg font-bold'>{vehicle.pricePerHour + ' ₽'}</span>
                        <span className='text-xs text-[#6B7280]'>/ час</span>
                    </div>
                    <Link to={generatePath('/vehicles/:id', {id: vehicle.id})}
                          className='bg-[#F97316] px-3.5 py-2.5 rounded-lg flex items-center'>
                        <span className='text-xs text-white'>Выбрать время</span>
                    </Link>
                </div>
            </div>
        </div>
    )
}