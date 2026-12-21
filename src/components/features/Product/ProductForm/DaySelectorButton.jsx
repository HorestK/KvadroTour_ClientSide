import DayButton from "./DayButton.jsx";

export default function DaySelectorButton({weekDay = 'пн', day = 0}){
    return (
        <div className='flex flex-col gap-1.5 items-center grow-1'>
            <span className='text-xs text-[#6B7280] font-bold'>{weekDay}</span>
            <DayButton numOfDay={day}/>
        </div>
    )
}