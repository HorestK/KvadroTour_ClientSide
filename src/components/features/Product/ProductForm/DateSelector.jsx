import DaySelectorButton from "./DaySelectorButton.jsx";
import InputContainer from "./InputContainer.jsx";

export default function DateSelector({title = ''}){
    return (
        <InputContainer className='md:w-[75%] lg:w-full'>
            <h3 className='text-sm font-bold'>{title}</h3>
            <div className='flex gap-1.5'>
                <DaySelectorButton weekDay='Пн' day='11'/>
                <DaySelectorButton weekDay='Вт' day='12'/>
                <DaySelectorButton weekDay='Ср' day='13'/>
                <DaySelectorButton weekDay='Чт' day='14'/>
                <DaySelectorButton weekDay='Пт' day='15'/>
                <DaySelectorButton weekDay='Сб' day='16'/>
                <DaySelectorButton weekDay='Вс' day='17'/>
            </div>
        </InputContainer>
    )
}