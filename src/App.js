import { BrowserRouter } from "react-router-dom";
import "./App.css";
import RoutesComponents from "./components/RoutesComponents";
import Header from "./components/Header";

function App() {
  return (
    <>
      <BrowserRouter>
        <Header />
        <RoutesComponents />
      </BrowserRouter>
    </>
  );
}

export default App;
