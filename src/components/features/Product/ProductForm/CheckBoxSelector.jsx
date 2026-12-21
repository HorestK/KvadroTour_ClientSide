import InputContainer from "./InputContainer.jsx";
import CheckBoxInput from "./CheckBoxInput.jsx";

export default function CheckBoxSelector({title = ''}){
    return (
        <InputContainer className='w-full md:w-[75%] lg:w-full'>
            <h3 className='text-sm font-bold'>{title}</h3>
            <CheckBoxInput/>
            <CheckBoxInput/>
            <CheckBoxInput/>
        </InputContainer>
    )
}