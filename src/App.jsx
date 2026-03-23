
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import NavBar from './components/NavBar'
import Home from './components/Home'
import Paste from './components/Paste'
import View from './components/View'

const router = createBrowserRouter(
  [
    {
      path:"/",
      element:
      <div className="w-full h-full flex flex-col">
         <NavBar />
         <Home />
      </div>
    },
    {
      path:"/pastes",
      element:
      <div  className="w-full h-full flex flex-col">
       <NavBar />
       <Paste />
      </div>
    },
    {
      path:"/pastes/:id",
      element:
       <div  className="w-full h-full flex flex-col">
        < NavBar />
        < View />
      </div>
    },
  ]
);

function App() {

  return (
    <div>
     <RouterProvider router={router} />
    </div>
  )
}

export default App
