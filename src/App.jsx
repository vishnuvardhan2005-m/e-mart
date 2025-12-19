import React from "react";
import { Routes, Route } from "react-router-dom";

import "./App.css";
import LandingPage from "./pages/LandingPage";
import Kitchen from "./components/Kitchen";
import MobilePage from "./pages/MobilePage";
import ComputersPage from "./pages/ComputersPage";
import WatchesPages from "./pages/WatchesPages";
import MenWear from "./pages/MenWearPage";
import WomanPage from "./pages/WomanPage";
import FurniturePage from "./pages/FurniturePage";
import AcPage from "./pages/AcPage";
import KitchenPage from "./pages/KitchenPage";
import BooksPage from "./pages/BooksPage";
import TvPage from "./pages/TvPage";
import SpeakerPage from "./pages/SpeakerPage";
import TvSingle from "./singles/TvSingle";
import SpeakerSingle from "./singles/SpeakerSingle";
import MobileSingle from "./singles/MobileSingle";
import UserCart from "./stores/data/UserCart";
import ComputerSingle from "./singles/ComputerSingle";
import WatchesSingle from "./singles/WatchesSingle";
import MenwearSingle from "./singles/MenwearSingle";
import WomanSingle from "./singles/WomanSingle";
import FurnitureSingle from "./singles/FurnitureSingle";
import AcSingle from "./singles/AcSingle";
import KitchenSingle from "./singles/KitchenSingle";
import BooksSingle from "./singles/BooksSingle";

const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/abc" element={<Kitchen />} />
        <Route path="/mobiles" element={<MobilePage />} />
        <Route path="/computers" element={<ComputersPage />} />
        <Route path="/watches" element={<WatchesPages />} />
        <Route path="/menwear" element={<MenWear />} />
        <Route path="/womanwear" element={<WomanPage />} />
        <Route path="/furniture" element={<FurniturePage />} />
        <Route path="/ac" element={<AcPage />} />
        <Route path="/kitchen" element={<KitchenPage />} />
        <Route path="/books" element={<BooksPage />} />
        <Route path="/tv" element={<TvPage />} />
        <Route path="/speaker" element={<SpeakerPage />} />

        <Route path="/mobiles/:id" element={<MobileSingle />} />
        <Route path="/computers/:id" element={<ComputerSingle />} />
        <Route path="/watches/:id" element={<WatchesSingle />} />
        <Route path="/menwear/:id" element={<MenwearSingle />} />
        <Route path="/womanwear/:id" element={<WomanSingle />} />
        <Route path="/furniture/:id" element={<FurnitureSingle />} />
        <Route path="/Ac/:id" element={<AcSingle />} />
        <Route path="/Kitchen/:id" element={<KitchenSingle />} />
        <Route path="/books/:id" element={<BooksSingle />} />
        <Route path="/tv/:id" element={<TvSingle />} />
        <Route path="/speaker/:id" element={<SpeakerSingle />} />

        <Route path="/cart" element={<UserCart />} />
      </Routes>
    </div>
  );
};

export default App;
