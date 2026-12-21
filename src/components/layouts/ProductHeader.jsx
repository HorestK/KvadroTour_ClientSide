import Container from "./Container.jsx";

export default function ProductHeader({categoryNamePath = '', productNamePath = ''}){
    return (
        <section>
            <Container>
                <p className='text-base text-[#4B5563] my-5'>
                    {`/${categoryNamePath}/${productNamePath}`}
                </p>
                <div className='flex flex-col gap-3.5'>
                    <h2 className='text-2xl md:text-3xl lg:text-4xl font-bold'>
                        Оформление бронирования и
                        календарь слотов
                    </h2>
                    <p className='text-base text-[#4B5563]'>
                        Исключено двойное бронирование — слоты
                        синхронизируются с графиком базы проката
                    </p>
                </div>
            </Container>
        </section>
    )
}