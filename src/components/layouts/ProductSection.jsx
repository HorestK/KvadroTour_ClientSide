import Photos from "../features/Product/Photos.jsx";
import NoteContainer from "../features/Product/NoteContainer.jsx";
import AttributeContainer from "../features/Product/AttributeContainer.jsx";
import ProductContainer from "./ProductContainer.jsx";

export default function ProductSection({className = ''}){
    return (
        <section className={`bg-[#F7F8FA] border border-[#E5E7EB] mx-4 rounded-2xl ${className}`}>
            <ProductContainer className='py-4 flex flex-col gap-4'>
                <Photos/>
                <div className='flex flex-col gap-2'>
                    <span className='text-xl font-bold'>CFMOTO CFORCE 600 EPS</span>
                    <p className='text-base text-[#4B5563]'>
                        Надёжный двухместный квадроцикл с
                        электроусилителем руля, лебёдкой и
                        вместительными кофрами. Подходит для
                        семейных прогулок и лесных бродов.
                    </p>
                </div>
                <NoteContainer>
                    <AttributeContainer/>
                    <AttributeContainer/>
                    <AttributeContainer/>
                    <AttributeContainer/>
                </NoteContainer>
                <NoteContainer>
                    <AttributeContainer/>
                    <AttributeContainer/>
                    <AttributeContainer/>
                    <AttributeContainer/>
                </NoteContainer>
            </ProductContainer>
        </section>
    )
}