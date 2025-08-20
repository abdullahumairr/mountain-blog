import "./App.css";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home.jsx";
import BlogDetail from "./pages/BlogDetail.jsx";

function App() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/blog-detail/:id" element={<BlogDetail />} />
      </Routes>
    </div>
  );
}

export default App;
