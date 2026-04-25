import Footer from '~/components/Footer'
import Navbar from '~/components/Navbar'
import { Navigate, Outlet, Route, Routes } from 'react-router-dom'
import { useSelector } from 'react-redux'
import Auth from '~/pages/Auth/Auth'
import AccountVerification from '~/pages/Auth/AccountVerification'
import NotFound from '~/pages/404/NotFound'
import { selectCurrentUser } from '~/redux/user/userSlice'
import type { User } from '~/types'
import HomePage from '~/pages/Home/Home'
import ProductPage from '~/pages/Product/Product'
import Cart from '~/pages/Cart/Cart'


const ProtectedRoute = ({ user }: { user: User | null }) => {
  if (!user) {
    return <Navigate to='/login' replace={true} />
  }

  return <Outlet />
}

function App() {
  const currentUser = useSelector(selectCurrentUser)

  return (
    <>
      <Navbar />
      <Routes>
        <Route element={<ProtectedRoute user={currentUser} />}>
          <Route path='/cart' element={<Cart />} />
        </Route>

        <Route path='/' element={<HomePage />} />
        <Route path='/auth' element={<Auth />} />
        <Route path='/login' element={<Auth />} />
        <Route path='/register' element={<Auth />} />
        <Route path='/account/verification' element={<AccountVerification />} />
        <Route path='/products/:id' element={<ProductPage />} />
        <Route path='/404' element={<NotFound />} />
        <Route path='*' element={<NotFound />} />
      </Routes>
      <Footer />
    </>
  )
}

export default App
