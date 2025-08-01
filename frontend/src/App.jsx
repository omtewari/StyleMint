import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import ProductPage from './pages/ProductPage';
import Navbar from './components/Navbar';
import CategoryPage from './pages/CategoryPage';
import BrandPage from './pages/BrandPage';
import CartPage from './pages/CartPage';
import WishlistPage from './pages/WishListPage';
import Login from './pages/Login';
import SignUp from './pages/SignUp';
import CheckoutPage from './pages/CheckOutPage';
import UserProfilePage from './pages/UserProfilePage';
import ProtectedRoute from './components/ProtectedRoute';
import SearchPage from './pages/SearchPage';
import SuccessPage from './pages/SuccessPage';

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/product/:id" element={<ProductPage />} />
        <Route path="/category/:category" element={<CategoryPage />} />
        <Route path="/brand/:brand" element={<BrandPage />} />
         <Route path="/search" element={<SearchPage />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/login" element={<Login />} />
        <Route path="/success" element={<SuccessPage />} />
        <Route path="*" element={<div style={{ color: 'red' }}>No match found</div>} />


        <Route
          path="/wishlist"
          element={
            <ProtectedRoute>
              <WishlistPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/checkout"
          element={
            <ProtectedRoute>
              <CheckoutPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/userprofile"
          element={
            <ProtectedRoute>
              <UserProfilePage />
            </ProtectedRoute>
          }

        />
        <Route
          path="/cart"
          element={
            <ProtectedRoute>
              <CartPage />
            </ProtectedRoute>
          } />
      </Routes>
    </Router>
  );
}

export default App;
