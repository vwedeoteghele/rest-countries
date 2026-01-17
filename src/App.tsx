import { useEffect, useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Header from "./Header";
import Search from "./Search";
import CardList from "./CardList";
import useThemeStore from "./store/theme-store";

function App() {
  const theme = useThemeStore((state) => state.theme);

  useEffect(() => {
    // document.documentElement.setAttribute("data-theme", theme);
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [theme]);
  return (
    <>
      <Header />
      <div className="py-10 px-16 bg-gray-100 ">
        <Search />
        <CardList />
      </div>
    </>
  );
}

export default App;
