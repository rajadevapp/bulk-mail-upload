import { useState } from 'react'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import './App.css'
import FromMail from './from-mail';
import FileUpload from './bulk-mail';
import BulkDataList from './bulk-mail-list';
import LoginPage from './login';
import SignUpPage from './signUp'
import GuestRoute from './GuestRoute'
import ProtectedRoute from './ProtectedRoute'
import useUserStore from "./store/useUserStore";

function App() {
  const [count, setCount] = useState(0);
  const user = useUserStore((state) => state.user);

  return (
    <>
        {/* <BrowserRouter>
            <Routes>
                <Route path="/" element={<FileUpload/>}/>
                {/* <Route path='/' element={<BulkDataList/>}/> 
                <Route path="/fromMail" element={<FromMail/>}/>
            </Routes>
        </BrowserRouter> */}
      <BrowserRouter>
        <Routes>
          <Route element={<GuestRoute/>}>
            <Route path='/login' element={<LoginPage/>}/>
            <Route path='/register' element={<SignUpPage/>}/>
          </Route>
          <Route element={<ProtectedRoute/>}>
            <Route path='/bulk-mail' element={user?.role == 'admin' ?  <BulkDataList/> : <FileUpload/>}/>
            <Route path="/fromMail" element={<FromMail/>}/>
          </Route>
      </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
