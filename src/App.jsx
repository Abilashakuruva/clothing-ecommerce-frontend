import { Routes ,Route} from 'react-router-dom'
import Home from './pages/Home'
import Products from './pages/Products'
import ProductDetail from './pages/ProductDetail'
import Checkout from './pages/Checkout'
import OrderSuccess from './pages/OrderSuccess'
import Cart from './pages/Cart'
import { AuthProvider } from './context/AuthContext'
import Navbar from './components/Navbar'
import './App.css'

const App = () => {
  return (
    <AuthProvider>
      <Navbar/>
    <Routes>      
      <Route path="/" element={<Home/>}/>
      <Route path="/products" element={<Products/>}/>
      <Route path="/product/:id" element={<ProductDetail/>}/>
      <Route path="/cart" element={<Cart/>}/>
      <Route path="/checkout" element={<Checkout/>}/>
      <Route path="/order/:id" element={<OrderSuccess/>}/>
     

      

    </Routes>
    </AuthProvider>
  )
}

export default App
