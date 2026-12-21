import Header from "../layouts/Header.jsx";
import ReviewSection from "../layouts/ReviewsSection.jsx";
import Footer from "../layouts/Footer.jsx";
import ProductHeader from "../layouts/ProductHeader.jsx";
import ProductSection from "../layouts/ProductSection.jsx";
import ProductBlank from "../layouts/ProductBlank.jsx";
import ProductReviewSection from "../layouts/ProductReviewsSection.jsx";

export default function ProductPage() {
    return (
        <>
            <Header/>
            <main className='flex flex-col gap-5'>
                <ProductHeader/>
                <div className='flex flex-col gap-5 lg:grid lg:grid-cols-2'>
                    <ProductSection/>
                    <ProductBlank/>
                </div>
                <ProductReviewSection/>
            </main>
            <Footer/>
        </>
    )
}