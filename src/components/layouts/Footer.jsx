import Logo from "../ui/Logo.jsx";
import Container from "./Container.jsx";

export default function Footer(){
    return (
        <footer className='bg-[#14181F] pt-16 pb-10'>
            <Container>
                <div className='flex flex-col md:grid md:grid-cols-2 lg:flex lg:flex-row lg:justify-between gap-6'>
                    <section className='flex flex-col gap-2.5'>
                        <div className='flex gap-2.5 items-center'>
                            <Logo/>
                            <h2 className='text-lg text-white font-bold'>КвадроТур</h2>
                        </div>
                        <p className='text-xs text-[#9CA3AF]'>
                            Платформа онлайн-бронирования квадроциклов,
                            экипировки и загородных маршрутов.
                        </p>
                    </section>
                    <section className='flex flex-col gap-1'>
                        <h2 className='text-sm text-white font-bold mb-1'>Точка старта и режим работы</h2>
                        <p className='text-xs text-[#D1D5DB]'>Лесной массив «Сосновка», ул. Туристическая, 14</p>
                        <p className='text-xs text-[#D1D5DB]'>Ежедневно: 09:00 – 21:00</p>
                    </section>
                    <section className='flex flex-col gap-1'>
                        <h2 className='text-sm text-white font-bold mb-1'>Клиентам</h2>
                        <p className='text-xs text-[#D1D5DB]'>Правила техники безопасности</p>
                        <p className='text-xs text-[#D1D5DB]'>Условия отмены и переноса брони</p>
                        <p className='text-xs text-[#D1D5DB]'>Панель администратора</p>
                    </section>
                    <section className='flex flex-col gap-1'>
                        <h2 className='text-sm text-white font-bold mb-1'>Контакты</h2>
                        <p className='text-xs text-[#D1D5DB]'>+375 (29) 555-40-20</p>
                        <p className='text-xs text-[#D1D5DB]'>booking@kvadrotour.example</p>
                    </section>
                </div>
            </Container>
        </footer>
    )
}