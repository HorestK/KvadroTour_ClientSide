import {Routes, Route} from 'react-router-dom'
import MainPage from "./components/pages/MainPage.jsx";
import VehiclePage from "./components/pages/VehiclePage.jsx";
import RoutePage from "./components/pages/RoutetPage.jsx";

function App() {
    return (
        <Routes>
            <Route path='/' element={<MainPage/>}/>
            <Route path='/vehicles/:id' element={<VehiclePage/>}/>
            <Route path='/routes/:id' element={<RoutePage/>}/>
        </Routes>
    )
}

export default App
