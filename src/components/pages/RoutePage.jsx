import Header from "../layouts/Header.jsx";
import Footer from "../layouts/Footer.jsx";
import ProductHeader from "../layouts/ProductHeader.jsx";
import ProductBlank from "../layouts/ProductBlank.jsx";
import ProductReviewSection from "../layouts/ProductReviewsSection.jsx";
import RouteDescription from "../layouts/RouteDescription.jsx";
import {useRouteStore} from "../../stores/routeStore.js";
import {useParams} from "react-router";
import {useEffect} from "react";

export default function RoutePage() {
    const {
        getRoute,
        route,
    } = useRouteStore()

    const routeId = +useParams().id

    useEffect(() => {
        getRoute(routeId)
    }, []);

    return (
        <>
            <Header/>
            <main className='flex flex-col gap-5'>
                <ProductHeader categoryNamePath='маршруты' productNamePath={route?.name}/>
                <div className='flex flex-col gap-5 lg:grid lg:grid-cols-2'>
                    <RouteDescription/>
                    <ProductBlank/>
                </div>
                <ProductReviewSection/>
            </main>
            <Footer/>
        </>
    )
}