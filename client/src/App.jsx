import {BrowserRouter as Router, Routes,Route } from "react-router-dom"
import Navbar from "./pages/Navbar"
import Auth from "./pages/Auth"
import Post from "./pages/CratePost"
// import Home from "./pages/Home"
function App() {
  return (
    <Router>
      <Navbar/>
      {/* <Home/> */}
      <Routes>
        <Route exact path="/Sign-in" element={<Auth/>}/>
        <Route exact path="/create-post" element={<Post/>}/>
      </Routes>
    </Router>
  )
}

export default App
