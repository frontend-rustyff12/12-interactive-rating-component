import { Routes, Route } from "react-router";
import Card from "./components/Card";
import Success from "./components/Success";
function App() {
  return (
    <Routes>
      <Route path="/" element={<Card />} />
      <Route path="/success" element={<Success />} />
    </Routes>
  );
}

export default App;
