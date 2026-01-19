import { useEffect, useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Header from "./Header";
import Search from "./Search";
import CardList from "./CardList";
import useThemeStore from "./store/theme-store";
import useTheme from "./useTheme";

function App() {
  // const theme = useThemeStore((state) => state.theme);
  const { theme } = useTheme();

  return (
    <div className=" bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-100 ">
      <Header />
      <div className="py-10 px-16 bg-gray-100  dark:bg-gray-900 dark:text-gray-200">
        <Search />
        <CardList />
      </div>
    </div>
  );
}

export default App;
