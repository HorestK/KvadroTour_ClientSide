import InputContainer from "./InputContainer.jsx";
import ChooserButton from "./ChooserButton.jsx";

export default function PaymentSelector({title = ''}){
    return (
        <InputContainer className='w-full md:w-[75%] lg:w-full'>
            <h3 className='text-sm font-bold'>5. Способ оплаты</h3>
            <ChooserButton value='Онлайн-предоплата (20%)'/>
            <ChooserButton value='Оплата на базе проката'/>
        </InputContainer>
    )
}