import DateSelector from "../features/Product/ProductForm/DateSelector.jsx";
import RadioSelector from "../features/Product/ProductForm/RadioSelector.jsx";
import TimeSelector from "../features/Product/ProductForm/TimeSelector.jsx";
import CheckBoxSelector from "../features/Product/ProductForm/CheckBoxSelector.jsx";
import PaymentSelector from "../features/Product/ProductForm/PaymentSelector.jsx";
import BookingSummary from "../features/Product/ProductForm/BookingSummary.jsx";
import ProductContainer from "./ProductContainer.jsx";

export default function ProductBlank() {
    const handleSubmit = (e) => {
        e.preventDefault()
    }

    return (
        <section className='bg-white border border-[#E5E7EB] rounded-xl mx-4'>
            <ProductContainer className='py-4'>
                <form onSubmit={handleSubmit}
                      className='flex flex-col gap-4'>
                    <DateSelector title='1. Выберите дату (Май 2026)'/>
                    <RadioSelector title='2. Выберите формат и маршрут'/>
                    <TimeSelector title='3. Свободные слоты на 14 мая'/>
                    <CheckBoxSelector title='4. Дополнительная экипировка и услуги'/>
                    <PaymentSelector title='5. Способ оплаты'/>
                    <BookingSummary/>
                </form>
            </ProductContainer>
        </section>
    )
}