import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import AppLayout from './Layout/AppLayout'
import ErrorPage from './Components/ErrorPage'
import Home from './Pages/Home'
import About from './Pages/About'
import Products from './Pages/Products'
import Features from './Pages/Features'
import Pricing from './Pages/Pricing'
import Team from './Pages/Team'
import Contact from './Pages/Contact'
import PrivacyPolicy from './Pages/Privacy'
import Terms from './Pages/Terms'

const App = () => {

  const router=createBrowserRouter([
    {
      path:"/",
      element:<AppLayout/>,
      errorElement:<ErrorPage/>,
      children:[
        {
          path:"/",
          element:<Home/>
        },
        {
          path:"/about-us",
          element:<About/>
        },
        {
          path:"/products",
          element:<Products/>
        },
        {
          path:"/features",
          element:<Features/>
        },
        {
          path:"/pricing",
          element:<Pricing/>
        },
        {
          path:"/team",
          element:<Team/>
        },
        {
          path:"/contact",
          element:<Contact/>
        },
        {
          path:"/privacy-policy",
          element:<PrivacyPolicy/>
        },
        {
          path:"/terms",
          element:<Terms/>
        },
      ]
    }
  ])
  
  return (
    <div>
      <RouterProvider router={router}></RouterProvider>
    </div>
  )
}

export default App