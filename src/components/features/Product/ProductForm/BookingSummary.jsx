import SubmitButton from "../../../ui/SubmitButton.jsx";

export default function BookingSummary(){
    return (
        <div className='bg-[#F7F8FA] rounded-xl p-3.5 flex flex-col gap-2 md:w-[75%] lg:w-full'>
            <div className='flex justify-between'>
                <span className='text-xs text-[#4B5563]'>Аренда 2 ч × 3 200 ₽</span>
                <span className='text-xs text-[#4B5563]'>6 400 ₽</span>
            </div>
            <div className='flex justify-between'>
                <span className='text-xs text-[#4B5563]'>Защитный костюм</span>
                <span className='text-xs text-[#4B5563]'>400 ₽</span>
            </div>
            <div className='flex flex-col gap-2'>
                <div className='flex justify-between border-t pt-2 border-[#E5E7EB]'>
                    <span className='text-base font-bold'>Итого к оплате</span>
                    <span className='text-base font-bold'>6 400 ₽</span>
                </div>
                <span className='text-xs text-[#6B7280]'>
                            + возвратный залог 5 000 ₽ на точке старта. Нажимая
                            кнопку, вы соглашаетесь с правилами техники
                            безопасности.
                        </span>
                <SubmitButton>
                    <span className='text-xm text-white font-bold'>Подтвердить бронирование</span>
                </SubmitButton>
            </div>
        </div>
    )
}