
import { useState } from 'react';
import './App.css';
import { routes } from './routes';
import { Route,Routes} from 'react-router-dom';
import AdminLayout from './Layouts/AdminLayout';
import AuthLayout from './Layouts/AuthLayout';
import Redirector from './components/routers/Redirector';
import { shallowEqual, useSelector } from 'react-redux';



function App() {

const [isAuthenticated,setIsAuthenticated]=useState(true);
const routesToRender=isAuthenticated?routes?.adminRoutes:routes?.authRoutes;
const {theme}=useSelector((s)=>s?.settings??{},shallowEqual);
  return (
    <div className="App" style={{background:`var(--${theme?.bodyColor})`}}>
    <Routes >
     <Route path='/' element={isAuthenticated?<AdminLayout/>:<AuthLayout/>}>
     
       {routesToRender?.map((route)=>
     {
      let Component=route?.Component;
      return   <Route path={route?.path}
       element={<Component onAuthSuccess={()=>setIsAuthenticated(true)} />}
       />
     }
)

       }
     <Route path='*' element={<Redirector/>}/>
     </Route>
     <Route path='*' element={<Redirector/>}/>
    </Routes>
    </div>
  );
}

export default App;
