import {Routes, Route} from 'react-router-dom'
import MainPage from "./components/pages/MainPage.jsx";
import ProductPage from "./components/pages/ProductPage.jsx";

function App() {
    return (
        <Routes>
            <Route path='/' element={<MainPage/>}/>
            <Route path='/products' element={<ProductPage/>}/>
        </Routes>
    )
}

export default App
