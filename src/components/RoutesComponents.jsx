import { Route, Routes } from "react-router-dom";
import About from "./About";
import Contact from "./Contact";
import Main from "./Main";

export default function RoutesComponents() {
  return (
    <Routes>
      <Route path="/home" index element={<Main />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
    </Routes>
  );
}
