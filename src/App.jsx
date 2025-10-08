
import { Routes,Route } from 'react-router-dom'
import './App.css'
import Footer from './components/Footer'
import Header from './components/Header'
import Home from './pages/Home'
import Cart from './pages/Cart'
import Wishlist from './pages/Wishlist'
import Addproduct from './pages/Addproduct'
import Pnf from './pages/Pnf'
import View from './pages/View'
import Product from './pages/Product'
import Edit from './pages/Edit'


function App() {


  return (
    <>
    <Header/>
<Routes>
  <Route path="/" element={<Home/>} />
  <Route path="/product" element={<Product />} />
  <Route path="/add-product" element={<Addproduct />} />
  <Route path="/cart" element={<Cart />} />
  <Route path="/wishlist" element={<Wishlist />} />
  <Route path="/edit/:id" element={<Edit />} />
 <Route path="*" element={<Pnf />} />
  
</Routes>


    <Footer/>
     
    </>
  )
}

export default App
