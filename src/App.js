import { BrowserRouter, Routes, Route } from "react-router-dom";
import About from "./Pages/About";
function App() {
  return (
    <><BrowserRouter>
      <Routes>
        <Route path="/About" element={<About />} />
      </Routes>
    </BrowserRouter><h2> welcome </h2></>
  );
}

export default App;