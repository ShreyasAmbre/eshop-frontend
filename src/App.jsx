import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from './pages/Home'
import Navbar from './components/Navbar'
import Signup from './pages/Signup'
import Login from './pages/Login'
import PublicLayout from './pages/PublicLayout'
import MainLayout from './pages/MainLayout'

const router = createBrowserRouter([
  {
    path: '/',
    element: <PublicLayout />,
    children: [
      { path: '/signup', element: <Signup /> },
      { path: '/login', element: <Login /> }
    ]
  },
  {
    path: '/main',
    element: <MainLayout />,
    children: [
      { path: 'home', element: <Home /> },
    ]
  },
])

const App = () => {
  return <RouterProvider router={router} />
}

export default App
