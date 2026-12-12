import HeroBannerPhoto from '../../assets/hero_banner.jpg'
import Form from "../features/HeroBannerForm/Form.jsx";
import Container from "./Container.jsx";

export default function HeroBanner(){
    return (
        <section className='py-7'>
            <Container>
                <div className='flex flex-col gap-8'>
                    <div className='flex flex-col lg:flex-row gap-6'>
                        <div className='flex flex-col gap-6'>
                            <div className='flex flex-col gap-3.5'>
                                <h2 className='text-2xl md:text-3xl lg:text-4xl font-bold'>
                                    Прокат квадроциклов и
                                    готовых маршрутов с
                                    онлайн-бронированием
                                </h2>
                                <p className='text-base text-[#4B5563]'>
                                    Выбирайте технику по мощности и
                                    вместимости, проверяйте свободные
                                    временные слоты в реальном времени и
                                    бронируйте заезд без звонков менеджеру.
                                </p>
                            </div>
                            <div className='flex flex-wrap gap-7'>
                                <div className='flex flex-col'>
                                    <span className='text-xl font-bold'>24 ед.</span>
                                    <span className='text-xs text-[#6B7280]'>техники в парке</span>
                                </div>
                                <div className='flex flex-col'>
                                    <span className='text-xl font-bold'>8 трас</span>
                                    <span className='text-xs text-[#6B7280]'>разной сложности</span>
                                </div>
                                <div className='flex flex-col'>
                                    <span className='text-xl font-bold'>100%</span>
                                    <span className='text-xs text-[#6B7280]'>экипировка включена</span>
                                </div>
                            </div>
                        </div>
                        <img src={HeroBannerPhoto}
                             alt='Banner'
                             className='object-cover rounded-2xl max-h-[290px]'
                        />
                    </div>
                    <Form/>
                </div>
            </Container>
        </section>
    )
}