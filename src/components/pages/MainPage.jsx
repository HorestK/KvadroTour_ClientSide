import Header from "../layouts/Header.jsx";
import HeroBanner from "../layouts/HeroBanner.jsx";
import CatalogSection from "../layouts/CatalogSection.jsx";
import ReviewSection from "../layouts/ReviewsSection.jsx";
import Footer from "../layouts/Footer.jsx";

export default function MainPage(){
    return (
        <>
            <Header/>
            <HeroBanner/>
            <CatalogSection/>
            <ReviewSection/>
            <Footer/>
        </>
    )
}