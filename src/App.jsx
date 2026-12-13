import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
// import ProtectedRoute from './components/common/ProtectedRoute'

import Registration from './pages/Registration'
import Login from './pages/Login'
import Login_Admin  from './admin/pages/Login_Admin'
import Login_User   from './user/pages/Login_User'
import Login_Seller from './seller/pages/Login_Seller'
import Registration_Seller from './seller/pages/Registration_Seller'
import Home from './pages/Home'
import Blogs from './pages/Blogs'
import Brands from './pages/Brands'
import Categories from './pages/Categories'
import Seller from './pages/Seller'
import Contact from './pages/Contact'
import ProductDetails from './pages/ProductDetails'
import CategoryProducts from './pages/CategoryProducts'
import BlogDetails from './pages/BlogDetails'
import SellerStore from './pages/SellerStore'
import BrandProducts from './pages/BrandProducts'
import FlashSale from './pages/FlashSale'
import FlashSaleDealProducts from './pages/FlashSaleDealProducts'
import SearchResults from './pages/SearchResults'
import TermsCondition from './pages/TermsCondition'
import ReturnPolicy from './pages/ReturnPolicy'
import SupportPolicy from './pages/SupportPolicy'
import PrivacyPolicy from './pages/PrivacyPolicy'
import Cart     from './pages/Cart'
import Checkout from './pages/Checkout'

// Admin Panel
import AdminLayout              from './admin/components/AdminLayout'
import Dashboard_Admin          from './admin/pages/Dashboard_Admin'
import AllProducts_Admin        from './admin/pages/AllProducts_Admin'
import InHouseProducts_Admin    from './admin/pages/InHouseProducts_Admin'
import AddNewProduct_Admin      from './admin/pages/AddNewProduct_Admin'
import CategoryBasedDiscount_Admin from './admin/pages/CategoryBasedDiscount_Admin'
// import ProductReviews_Admin     from './admin/pages/ProductReviews_Admin'
import Customers_Admin          from './admin/pages/Customers_Admin'
import AddNewCustomer_Admin     from './admin/pages/AddNewCustomer_Admin'
import EditCustomer_Admin       from './admin/pages/EditCustomer_Admin'
import AllProductsSeller_Admin  from './admin/pages/AllProductsSeller_Admin'
import AllSellers_Admin         from './admin/pages/AllSellers_Admin'
import AddNewSeller_Admin       from './admin/pages/AddNewSeller_Admin'
import EditSeller_Admin         from './admin/pages/EditSeller_Admin'
import AppliedSeller_Admin      from './admin/pages/AppliedSeller_Admin'
import SellerRating_Admin       from './admin/pages/SellerRating_Admin'
import AllBrands_Admin          from './admin/pages/AllBrands_Admin'
import AddNewBrand_Admin        from './admin/pages/AddNewBrand_Admin'
import EditBrand_Admin          from './admin/pages/EditBrand_Admin'
import EditProduct_Admin        from './admin/pages/EditProduct_Admin'
import AllCategories_Admin      from './admin/pages/AllCategories_Admin'
import AddNewCategory_Admin     from './admin/pages/AddNewCategory_Admin'
import AllPosts_Admin           from './admin/pages/AllPosts_Admin'
import AddNewPost_Admin         from './admin/pages/AddNewPost_Admin'
import EditPost_Admin           from './admin/pages/EditPost_Admin'
import BlogCategories_Admin     from './admin/pages/BlogCategories_Admin'
import RefundRequests_Admin     from './admin/pages/RefundRequests_Admin'
import RefundReasons_Admin      from './admin/pages/RefundReasons_Admin'
import AllOrders_Admin          from './admin/pages/AllOrders_Admin'
import InhouseOrders_Admin      from './admin/pages/InhouseOrders_Admin'
import SellerOrders_Admin       from './admin/pages/SellerOrders_Admin'
import PickupPointOrders_Admin  from './admin/pages/PickupPointOrders_Admin'
import UnpaidOrders_Admin       from './admin/pages/UnpaidOrders_Admin'
import ProductReviews_Admin     from './admin/pages/ProductReviews_Admin';
import HomeSettings_Admin       from './admin/pages/HomeSettings_Admin';
import ViewOrder_Admin          from './admin/pages/ViewOrder_Admin';
import Profile_Admin          from './admin/pages/Profile_Admin';

// Seller Panel
import SellerLayout       from './seller/components/SellerLayout'
import Dashboard_Seller   from './seller/pages/Dashboard_Seller'
import Product_Seller     from './seller/pages/Product_Seller'
import Orders_Seller      from './seller/pages/Orders_Seller'
import Refund_Seller      from './seller/pages/Refund_Seller'
import AddNewProduct_Seller      from './seller/pages/AddNewProduct_Seller'
import EditProduct_Seller        from './seller/pages/EditProduct_Seller'
import ViewOrder_Seller          from './seller/pages/ViewOrder_Seller'
import PickupPointOrders_Seller  from './seller/pages/PickupPointOrders_Seller'
import UnpaidOrders_Seller       from './seller/pages/UnpaidOrders_Seller'
import SellerRating_Seller       from './seller/pages/SellerRating_Seller'
import Profile_Seller           from './seller/pages/Profile_Seller'


// User Panel
import UserLayout             from './user/components/UserLayout'
import Dashboard_User         from './user/pages/Dashboard_User'
import Wishlist_User          from './user/pages/Wishlist_User'
import RefundRequests_User    from './user/pages/RefundRequests_User'
import ManageProfile_User     from './user/pages/ManageProfile_User'
import MyWallet_User          from './user/pages/MyWallet_User'
import FollowedSellers_User   from './user/pages/FollowedSellers_User'
import DeleteAccount_User     from './user/pages/DeleteAccount_User'
import UserComingSoon         from './user/components/UserComingSoon'
import PurchaseHistory_User from './user/pages/PurchaseHistory_User'

// Placeholders

function AdminComingSoon() {
  return (
    <div className="text-center py-20 px-4">
      <div className="text-[48px] mb-4">🚧</div>
      <h2 className="text-[20px] font-bold text-[#232734] mb-2">Coming Soon</h2>
      <p className="text-[#a1a5b3] text-[14px]">
        This section will be connected to the API in a future update.
      </p>
    </div>
  )
}
