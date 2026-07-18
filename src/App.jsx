import { Suspense, useState } from 'react'
import './App.css'
import {createBrowserRouter, Outlet, RouterProvider, useLocation} from "react-router-dom"
import Login from './pages/puplic/Login.jsx';
import { useEffect } from 'react';
import MarketPlace from './pages/puplic/MarketPlace.jsx';
import Header from './components/Header.jsx';
import Home from './pages/puplic/Home.jsx';
import ForgetPassword from './pages/puplic/ForgetPassword.jsx';
function ScrollToTop() {
const { pathname } = useLocation()
useEffect(() => {
  window.scrollTo(0, 0);
}, [pathname]);
return null;
}
function RootLayout(){
return(
  <>
        <ScrollToTop />
        <Header/>
        <Outlet/>
        </>
        )
}
const router =createBrowserRouter([
  {path:"/",element:<RootLayout/>,children:[
    {index:true , element:<Home/>},
    {path:"/market-place",element:<MarketPlace/>},
    {path:"/login" ,element:<Login/>},
    {path:"/forget-password" ,element:<ForgetPassword/>}
  ]}
])
function App() {
  return (
    <>
      <Suspense  fallback={<div>Loading...</div>}>
        <RouterProvider router={router}>
        </RouterProvider>
      </Suspense>
    </>
  )}
export default App
