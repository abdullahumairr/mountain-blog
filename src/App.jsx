import "./App.css";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import BlogDetail from "./pages/BlogDetail";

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
