import Header from "../layouts/Header.jsx";
import Footer from "../layouts/Footer.jsx";
import ProductHeader from "../layouts/ProductHeader.jsx";
import VehicleDescription from "../layouts/VehicleDescription.jsx";
import ProductBlank from "../layouts/ProductBlank.jsx";
import ProductReviewSection from "../layouts/ProductReviewsSection.jsx";
import {useVehicleStore} from "../../stores/vehicleStore.js";
import {useEffect} from "react";
import {useParams} from "react-router";

export default function VehiclePage() {
    const {
        vehicle,
        getVehicle,
    } = useVehicleStore()

    const vehicleId = useParams().id

    useEffect(() => {
        console.log(vehicleId);
        getVehicle(vehicleId)
    }, []);

    return (
        <>
            <Header/>
            <main className='flex flex-col gap-5'>
                <ProductHeader categoryNamePath='техника' productNamePath={vehicle?.brand?.name + ' ' + vehicle?.name}/>
                <div className='flex flex-col gap-5 lg:grid lg:grid-cols-2'>
                    <VehicleDescription/>
                    <ProductBlank/>
                </div>
                <ProductReviewSection/>
            </main>
            <Footer/>
        </>
    )
}