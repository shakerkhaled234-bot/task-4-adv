import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Authroot from './pages/Authroot.tsx'
import DashbordRoot from './pages/DashbordRoot.tsx'
import Login from './pages/login.tsx'
import Register from './pages/Register.tsx'
import ReadItem from './pages/ReadItem.tsx'
import AddItem from './pages/AddItem.tsx'
import EditItem from './pages/EditItem.tsx'


const routes = createBrowserRouter([
  {
    path : "/",
    element : <Authroot/>,
    children : [
      {
        path : "",
        element : <Login/>
      },
       {
        path : "register",
        element : <Register/>
      },
    ]
    },
    {
        path : "/dashboard",
        element : <DashbordRoot/>,
        children:[
          {
            path : "",
            element : <ReadItem/>
          },
          {
            path : "add",
            element : <AddItem/>
          },
             {
            path : "edit/:id",
            element : <EditItem/>
          }
        ]
      }
  
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
<RouterProvider router={routes}/>
  </StrictMode>,
)
