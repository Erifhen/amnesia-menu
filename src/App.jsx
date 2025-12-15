import { useState } from "react";
import menu from "./data/menu.json";
import Header from "./components/Header";
import CategoryNav from "./components/CategoryNav";
import MenuSection from "./components/MenuSection";

import "./styles/global.css";

export default function App() {
  const [activeCategory, setActiveCategory] = useState("drinks");

  const category = menu.categories.find(c => c.id === activeCategory);

  return (
    <div className="app">
      <Header />
      <CategoryNav
        categories={menu.categories}
        active={activeCategory}
        onChange={setActiveCategory}
      />
      <MenuSection category={category} />
    </div>
  );
}
