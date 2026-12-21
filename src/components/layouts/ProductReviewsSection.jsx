import ReviewItem from "../features/Reviews/ReviewItem.jsx";
import Container from "./Container.jsx";
import {Star} from 'lucide-react'
import DefaultButton from "../ui/DefaultButton.jsx";

export default function ProductReviewSection() {
    return (
        <section className='bg-[#F7F8FA] pt-8 pb-5'>
            <Container className='flex flex-col gap-6'>
                <div className='flex flex-col'>
                    <div className='flex flex-col gap-2 md:flex-row md:justify-between md:items-start'>
                        <div className='flex flex-col gap-1'>
                            <h2 className='text-xl font-bold'>Отзывы о CFMOTO CFORCE 600 EPS</h2>
                            <span className='flex gap-1 items-center w-fit'>
                                <Star className='size-3.5' fill='#F97316' color='#F97316'/>
                                <span className='text-sm text-[#6B7280]'>4.9 из 5 • 42 отзыва</span>
                            </span>
                        </div>
                        <DefaultButton className='w-fit'>
                            <span className='text-sm font-bold w-fit'>Оставить отзыв</span>
                        </DefaultButton>
                    </div>
                </div>
                <div className='flex flex-col items-center gap-3 md:grid md:grid-cols-2 lg:grid-cols-3'>
                    <ReviewItem/>
                    <ReviewItem/>
                    <ReviewItem/>
                    <ReviewItem/>
                    <ReviewItem/>
                    <ReviewItem/>
                    <ReviewItem/>
                </div>
                <div className='w-full flex justify-center'>
                    <DefaultButton className='w-fit'>
                        <span className='text-sm font-bold w-fit'>Показать все отзывы (42)</span>
                    </DefaultButton>
                </div>
            </Container>
        </section>
    )
}