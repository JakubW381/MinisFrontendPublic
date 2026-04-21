import './App.css';
import { Routes, Route } from 'react-router-dom';
import { React, useState } from 'react';
import api from './axios/Axios';

// Pages
import Home from './components/home/Home';
import Shop from './components/shop/Shop';
import Gallery from './components/galery/Gallery';
import Commissions from './components/commissions/Commissions'
import ItemPage from './components/singleItem/ItemPage';
import Login from './components/login/Login';
import Register from './components/register/Register';
import Dashboard from './components/dashboard/Dashboard';
import NotFound from './components/NotFound';
import UserPage from './components/userPage/UserPage';

// Dashboard children
import CommissionsDash from './components/dashboard/commisions/CommissionsDash';
import GalleryPosts from './components/dashboard/gallery-posts/GalleryPosts';
import ShopPosts from './components/dashboard/shop-posts/ShopPosts';
import EditSP from './components/dashboard/shop-posts/edit/EditSP';
import EditGP from './components/dashboard/gallery-posts/edit/EditGP';
import EditCOM from './components/dashboard/commisions/edit/EditCOM';
import Transactions from './components/dashboard/transactions/Transactions';
import { CartProvider } from './components/cart/Cart';
import Checkout from './components/checkout/Checkout';



function App() {
  const [itemPage, setItemPage] = useState();

  const getItemPage = async (itemPageId) => {
    try {
      const response = await api.get(`/api/shop/${itemPageId}`);
      setItemPage(response.data);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <CartProvider>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/shop' element={<Shop />} />
        <Route path='/gallery' element={<Gallery />} />
        <Route path='/commissions' element={<Commissions />} />
        <Route path='/shop/:itemId' element={<ItemPage getItemData={getItemPage} item={itemPage} />} />
        <Route path='/login' element={<Login />} />
        <Route path='/register' element={<Register />} />
        <Route path='/user-profile' element={<UserPage />} />
        <Route path='/checkout' element={<Checkout />} />


        <Route path='/dashboard' element={<Dashboard />}>
          <Route index element={<ShopPosts />} />
          <Route path='shop-posts' element={<ShopPosts />} />
          <Route path='shop-posts/edit/:id' element={<EditSP />} />
          <Route path='gallery-posts' element={<GalleryPosts />} />
          <Route path='gallery-posts/edit/:id' element={<EditGP />} />
          <Route path='commissions' element={<CommissionsDash />} />
          <Route path='commissions/edit/:id' element={<EditCOM />} />
          <Route path='transactions' element={<Transactions />} />
        </Route>

        <Route path='*'
          element={
            <NotFound
              error="404"
              desc="Page Not Found"
            />
          } />
      </Routes>
    </CartProvider>
  );
}

export default App;
