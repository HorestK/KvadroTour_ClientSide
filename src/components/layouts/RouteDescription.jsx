import Photos from "../features/Product/Photos.jsx";
import NoteContainer from "../features/Product/NoteContainer.jsx";
import AttributeContainer from "../features/Product/AttributeContainer.jsx";
import ProductContainer from "./ProductContainer.jsx";
import {useRouteStore} from "../../stores/routeStore.js";

export default function RouteDescription({className = ''}){
    const {route} = useRouteStore()

    return (
        <section className={`bg-[#F7F8FA] border border-[#E5E7EB] mx-4 rounded-2xl ${className}`}>
            <ProductContainer className='py-4 flex flex-col gap-4'>
                <Photos photos={route?.photos}/>
                <div className='flex flex-col gap-2'>
                    <span className='text-xl font-bold'>{route?.name}</span>
                    <p className='text-base text-[#4B5563]'>{route?.description}</p>
                </div>
                <NoteContainer title='Основная информация'>
                    <AttributeContainer name='Сложность:' value={route?.difficulty?.name}/>
                    <AttributeContainer name='Длительность:' value={route?.duration}/>
                    <AttributeContainer name='Дистанция:' value={route?.distance}/>
                </NoteContainer>
                <NoteContainer title='Аттрибуты'>
                    {route?.attributes?.map( (a) => <AttributeContainer key={a?.id}
                                                                        name={a?.name + ':'}
                                                                        value={a?.value}/>
                    )}
                </NoteContainer>
            </ProductContainer>
        </section>
    )
}