import InputContainer from "./InputContainer.jsx";
import RadioInput from "./RadioInput.jsx";

export default function RadioSelector({title = ''}){
    return (
        <InputContainer className='w-full md:w-[75%] lg:w-full'>
            <h3 className='text-sm font-bold'>{title}</h3>
            <RadioInput/>
            <RadioInput/>
            <RadioInput/>
        </InputContainer>
    )
}