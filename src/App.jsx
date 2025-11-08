import { Link, Route, Routes } from "react-router-dom";
import Register from "./component/Register";
import Login from "./component/Login";
import Dashbord from "./component/Dashbord";

const App = () => {
  return (
    <>
      <nav className="bg-blue-600 shadow-lg">
        <div className="container mx-auto px-4">
          <div className="flex justify-center gap-8 py-4"> 
            <Link 
              to="/" 
              className="text-white hover:text-blue-200 font-medium transition duration-300"
            >
              Register
            </Link>
            <Link 
              to="/login" 
              className="text-white hover:text-blue-200 font-medium transition duration-300"
            >
              Login
            </Link>
            <Link 
              to="/dashbord" 
              className="text-white hover:text-blue-200 font-medium transition duration-300"
            >
              Dashboard
            </Link>
          </div>
        </div>
      </nav>

      <main className="min-h-screen bg-gray-50">
        <Routes>
          <Route path="/" element={<Register/>}/>
          <Route path="/login" element={<Login/>}/>
          <Route path="/dashbord" element={<Dashbord/>}/>
        </Routes>
      </main>
    </>
  )
}

export default App;