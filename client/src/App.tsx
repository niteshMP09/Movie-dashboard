import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { LoginPage } from "./components/pages/LoginPage/LoginPage";
import { MovieListPage } from "./components/pages/MovieListPage/MovieListPage";
import { MovieCreatePage } from "./components/pages/MovieCreatePage/MovieCreatePage";
import { MovieEditPage } from "./components/pages/MovieEditPage/MovieEditPage";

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
