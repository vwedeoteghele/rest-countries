import React from "react";
import Card from "./Card";
import data from "./data.json";
import { Link } from "react-router-dom";
import useCountryStore from "./store/country-store";

const CardList = () => {
  const countries = useCountryStore((state) => state.countries);
  console.log(countries);
  return (
    <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-6 items-center place-items-center max-w-7xl mx-auto">
      {countries.map((country) => (
        <Link to={`/country/${country.alpha3Code}`} state={country}>
          <Card
            name={country.name}
            capital={country.capital}
            population={country.population}
            region={country.region}
            flag={country.flag}
          />
        </Link>
      ))}
    </div>
  );
};

export default CardList;
