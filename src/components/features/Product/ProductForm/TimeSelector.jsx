import InputContainer from "./InputContainer.jsx";
import TimeSelectorButton from "./TimeSelectorButton.jsx";

export default function TimeSelector({title = ''}){
    return (
        <InputContainer className='w-full md:w-[75%] lg:w-full'>
            <h3 className='text-sm font-bold '>{title}</h3>
            <div className='flex flex-col gap-1.5 md:grid md:grid-cols-2 md:gap-1.5'>
                <TimeSelectorButton value='10:00 — Занято' disabled={true}/>
                <TimeSelectorButton value='12:00 — Свободно' selected={true}/>
                <TimeSelectorButton value='14:30 — Свободно'/>
                <TimeSelectorButton value='17:00 — Свободно'/>
            </div>
        </InputContainer>
    )
}