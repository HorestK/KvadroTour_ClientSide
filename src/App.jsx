import Header from "./components/layouts/Header.jsx";
import HeroBanner from "./components/layouts/HeroBanner.jsx";
import CatalogSection from "./components/layouts/CatalogSection.jsx";
import ReviewItem from "./components/features/Reviews/ReviewItem.jsx";
import ReviewSection from "./components/layouts/ReviewsSection.jsx";


function App() {
    return (
        <>
            <Header/>
            <HeroBanner/>
            <CatalogSection/>
            <ReviewSection/>
        </>
    )
}

export default App
