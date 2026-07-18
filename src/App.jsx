import { Suspense, useState } from 'react'
import './App.css'
import {createBrowserRouter, Outlet, RouterProvider, useLocation} from "react-router-dom"
import Login from './pages/puplic/Login.jsx';
import { useEffect } from 'react';
import MarketPlace from './pages/puplic/MarketPlace.jsx';
import Header from './components/Header.jsx';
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
        <Outlet/>
        </>
        )
}
function App() {
  const router =createBrowserRouter([
    {path:"/",element:<RootLayout/>,children:[
      {index:true , element:<Login/>},
      {  path:"/market-place",element:<MarketPlace/>}
    ]}
  ])
  return (
    <>
      <Suspense  fallback={<div>Loading...</div>}>
      <Header/>
        <RouterProvider router={router}></RouterProvider>
      </Suspense>
    </>
  )}
export default App
