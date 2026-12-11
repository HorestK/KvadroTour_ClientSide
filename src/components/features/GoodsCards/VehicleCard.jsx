import NoImage from '../../../assets/no_image.jpg'
import CardAttributes from "./CardAttributes.jsx";
import Attribute from "./Attribute.jsx";
import Button from "../../ui/Button.jsx";
import TagItem from "./TagItem.jsx";
import RaitingBar from "./RaitingBar.jsx";

export default function VehicleCard() {
    return (
        <div className='bg-white border border-[#E5E7EB] rounded-xl md:min-w-[300px] grow-1'>
            <div className='relative'>
                <img src={NoImage}
                     alt='vehicle'
                     className='object-cover rounded-t-xl w-full md:max-h-[175px]'
                />
                <div className='absolute inset-0 p-4 flex flex-col gap-[30%]'>
                    <TagItem/>
                    <RaitingBar/>
                </div>
            </div>
            <div className='flex flex-col gap-2.5 px-4'>
                <span className='text-xs text-[#6B7280]'>Двухместный • Утилитарный</span>
                <h3 className='text-base font-bold'>CFMOTO CFORCE 600 EPS</h3>
                <CardAttributes>
                    <Attribute/>
                    <Attribute/>
                    <Attribute/>
                    <Attribute/>
                </CardAttributes>
                <div className='flex justify-between items-center border-t border-[#F3F4F6] pt-1.5 mb-2.5'>
                    <div>
                        <span className='text-lg font-bold'>3 200 ₽</span>
                        <span className='text-xs text-[#6B7280]'>/ час</span>
                    </div>
                    <Button>
                        <span className='text-xs text-white'>Выбрать время</span>
                    </Button>
                </div>
            </div>
        </div>
    )
}