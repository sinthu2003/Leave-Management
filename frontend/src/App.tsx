import { BrowserRouter, Routes,Route } from "react-router-dom"
import Request from "./components/Employee/Request"
import Login from "./components/Auth/Login"
import Register from "./components/Auth/Register"
import ProtectedRoute from "./components/Auth/ProtectedRoute"
import AuthPage from "./components/Auth/AuthPage"
import ApprovalList from "./components/Manager/ApprovalList"
import { AdminRoute } from "./components/Auth/AdminRoute"
import { RoleProvider } from "./components/Context/Role.context"

function App() {

  return (
    <>
    <RoleProvider>
      <BrowserRouter>
        <Routes>
          {/* request */}
          <Route element={<ProtectedRoute />}>
            <Route path="/request" element={<Request/>}/>
          </Route>
          {/* auth */}
          <Route element={<AuthPage/>}>
            <Route path="/login" element={<Login/>}/>
            <Route path="/register" element={<Register/>}/>
          </Route>
          {/* approval */}
          <Route element={<AdminRoute allowedRole={['admin']}/>}>
              <Route path='/approval' element={<ApprovalList/>}/>
          </Route>
        </Routes>
      </BrowserRouter>
    </RoleProvider>
    </>
  )
}

export default App
