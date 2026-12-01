import { Route, Routes } from "react-router";
import "./App.css";

import Header from "./components/layouts/Header";
import Footer from "./components/layouts/Footer";

import Home from "./pages/Home";
import MovieDetails from "./pages/MovieDetails";
import Favorites from "./pages/Favorites";

import NotFound from "./components/sections/NotFound";

function App() {
  return (
    <>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/favorites" element={<Favorites />} />

        <Route
          path="/movies/:id"
          element={<MovieDetails />}
        />

        <Route path="*" element={<NotFound />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;
