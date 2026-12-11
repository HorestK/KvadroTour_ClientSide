import Header from "./components/layouts/Header.jsx";
import HeroBanner from "./components/layouts/HeroBanner.jsx";
import CatalogSection from "./components/layouts/CatalogSection.jsx";
import ReviewItem from "./components/features/Reviews/ReviewItem.jsx";
import ReviewSection from "./components/layouts/ReviewsSection.jsx";
import Footer from "./components/layouts/Footer.jsx";


function App() {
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

export default App
