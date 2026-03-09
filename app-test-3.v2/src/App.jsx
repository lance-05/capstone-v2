import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Navbar  from "./components/Navbar";
import Footer  from "./components/Footer";
import Home         from "./pages/Home/home";
import Requirements  from "./pages/Requirements/requirements";
import About         from "./pages/About/about";
import FAQs          from "./pages/FAQs/faqs";
import Login         from "./pages/Login";
import Register      from "./pages/Register";
import NotFound404 from "./pages/404page";

function WithLayout({ children, activePage }) {
  return (
    <>
      <Navbar activePage={activePage} />
      {children}
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/"             element={<WithLayout activePage="home"><Home /></WithLayout>} />
        <Route path="/requirements" element={<WithLayout activePage="requirements"><Requirements /></WithLayout>} />
        <Route path="/about"        element={<WithLayout activePage="about"><About /></WithLayout>} />
        <Route path="/faqs"         element={<WithLayout activePage="faqs"><FAQs /></WithLayout>} />
        <Route path="/login"        element={<Login />} />
        <Route path="/register"     element={<Register />} />
        <Route path="*"             element={<NotFound404 />} />
      </Routes>
    </BrowserRouter>
  );
}