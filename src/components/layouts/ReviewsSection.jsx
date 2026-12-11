import ReviewItem from "../features/Reviews/ReviewItem.jsx";

export default function ReviewSection(){
    return (
        <section className='bg-[#F7F8FA] px-4 pt-8 pb-5 flex flex-col gap-6'>
            <h2 className='text-2xl '>Отзывы клиентов</h2>
            <div className='flex flex-nowrap overflow-auto gap-5'>
                <ReviewItem/>
                <ReviewItem/>
            </div>
        </section>
    )
}