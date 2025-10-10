import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import {
  LoginPage,
  MovieCreatePage,
  MovieEditPage,
  MovieListPage,
} from "@/components";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/movies" element={<MovieListPage />} />
        <Route path="/movies/create" element={<MovieCreatePage />} />
        <Route path="/movies/:id/edit" element={<MovieEditPage />} />
      </Routes>
    </Router>
  );
}

export default App;
