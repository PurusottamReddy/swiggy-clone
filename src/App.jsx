import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/home.jsx";
import NavBar from "./components/nav";
import RestrPage from "./pages/restrpage";
import Cart from "./pages/cart";
import HelpSupport from "./pages/help.jsx";
function App() {
  return (
    <>
      <BrowserRouter>
        <NavBar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/restaurant/:id" element={<RestrPage />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/help" element={<HelpSupport/>}/>
        </Routes>
      </BrowserRouter>
    </>
  );
}
export default App;
