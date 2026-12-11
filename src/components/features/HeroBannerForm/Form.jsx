import Input from "./Input.jsx";
import Select from "./Select.jsx";

export default function Form(){
    return (
        <form className='bg-[#F7F8FA] border border-[#E5E7EB] rounded-xl p-4 flex flex-col gap-3'>
            <Input type='date'
                   title='Дата заезда'/>
            <Input type='time'
                   title='Время старта'
            />
            <Select title='Длительность'>
                <option>Выберите длительность</option>
                <option value='2'>2 часа</option>
            </Select>
            <Select title='Тип техники'>
                <option value='1'>Одноместные</option>
                <option value='2'>Двухместные</option>
            </Select>
            <button type='submit'
                    className='w-full bg-[#F97316] justify-center items-center py-3.5 rounded-lg'
            >
                <span className='text-sm text-white font-bold'>Найти свободные</span>
            </button>
        </form>
    )
}