import ReviewItem from "../features/Reviews/ReviewItem.jsx";
import Container from "./Container.jsx";

export default function ReviewSection(){
    return (
        <section className='bg-[#F7F8FA] pt-8 pb-5'>
            <Container className='flex flex-col gap-6'>
                <h2 className='text-2xl font-bold'>Отзывы клиентов</h2>
                <div className='flex flex-nowrap overflow-auto gap-5'>
                    <ReviewItem className='max-w-[300px]'/>
                    <ReviewItem className='max-w-[300px]'/>
                    <ReviewItem className='max-w-[300px]'/>
                    <ReviewItem className='max-w-[300px]'/>
                    <ReviewItem className='max-w-[300px]'/>
                    <ReviewItem className='max-w-[300px]'/>
                    <ReviewItem className='max-w-[300px]'/>
                </div>
            </Container>
        </section>
    )
}