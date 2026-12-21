import Photos from "../features/Product/Photos.jsx";
import NoteContainer from "../features/Product/NoteContainer.jsx";
import AttributeContainer from "../features/Product/AttributeContainer.jsx";
import ProductContainer from "./ProductContainer.jsx";
import {useVehicleStore} from "../../stores/vehicleStore.js";

export default function VehicleDescription({className = ''}){
    const {vehicle} = useVehicleStore()

    return (
        <section className={`bg-[#F7F8FA] border border-[#E5E7EB] mx-4 rounded-2xl ${className}`}>
            <ProductContainer className='py-4 flex flex-col gap-4'>
                <Photos photos={vehicle?.photos}/>
                <div className='flex flex-col gap-2'>
                    <span className='text-xl font-bold'>{vehicle?.brand?.name} {vehicle?.name}</span>
                    <p className='text-base text-[#4B5563]'>{vehicle?.description}</p>
                </div>
                <NoteContainer title='Технические характеристики'>
                    {vehicle?.attributes?.map( (a) => <AttributeContainer key={a.id}
                                                                          name={a.name + ':'}
                                                                          value={a.value}/>
                    )}
                    <AttributeContainer name='Вместимость:'
                                        value={vehicle?.numOfSeats > 1
                                            ? vehicle?.numOfSeats + ' места'
                                            : vehicle?.numOfSeats + ' место'}/>
                </NoteContainer>
                <NoteContainer title='Условия допуска и безопасность'>
                    <AttributeContainer name='Возраст водителя:' value={'от ' + vehicle?.ageLimit + ' лет'}/>
                    {vehicle?.ageLimit === 18
                        && <AttributeContainer name='Права' value='Категория A1 / B (трактор-машинист)'/>
                    }
                    <AttributeContainer name='Возвратный залог:' value={`${vehicle?.deposit} ₽ наличными или картой`}/>
                </NoteContainer>
            </ProductContainer>
        </section>
    )
}