import Input from "./Input.jsx";
import Select from "./Select.jsx";
import SubmitButton from "../../ui/SubmitButton.jsx";

export default function Form(){
    return (
        <form className='bg-[#F7F8FA] border border-[#E5E7EB] rounded-xl p-4'>
            <div className='flex md:grid md:grid-cols-2 flex-col gap-3 mb-3'>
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
            </div>
            <SubmitButton className='w-full'>
                <span className='text-sm text-white font-bold'>Найти свободные</span>
            </SubmitButton>
        </form>
    )
}