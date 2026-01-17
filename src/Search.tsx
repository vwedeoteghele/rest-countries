import React, { useState, useEffect } from "react";

import useCountryStore from "./store/country-store";

const Search = () => {
  //   const [countries, setCountries] = useState<Country[]>([]);
  const setCountries = useCountryStore((state) => state.setCountries);
  const [region, setRegion] = useState("");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);

  const REGIONS = ["Africa", "Americas", "Asia", "Europe", "Oceania"];
  const BASE_URL = "https://restcountries.com/v2";
  const FIELDS = "name,alpha3Code,capital,region,population,flag";

  async function fetchCountries(search: string, region: string) {
    let url = "";

    // 1️⃣ No search, no region → ALL
    if (!search && !region) {
      url = `${BASE_URL}/all?fields=${FIELDS}`;
    }

    // 2️⃣ Search only
    else if (search && !region) {
      url = `${BASE_URL}/name/${search}?fields=${FIELDS}`;
    }

    // 3️⃣ Region only
    else if (!search && region) {
      url = `${BASE_URL}/region/${region}?fields=${FIELDS}`;
    }

    // 4️⃣ Search + region → fetch region, filter locally
    else {
      url = `${BASE_URL}/region/${region}?fields=${FIELDS}`;
    }

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("Failed to fetch countries");
    }

    let data = await response.json();

    // Client-side filtering for search + region
    if (search && region) {
      data = data.filter((country: any) =>
        country.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    return data;
  }

  useEffect(() => {
    setLoading(true);

    fetchCountries(search, region)
      .then(setCountries)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [search, region, setCountries]);

  //   useEffect(() => {
  //     async function fetchCountries() {
  //       setLoading(true);

  //       const url = region
  //         ? `https://restcountries.com/v2/region/${region}`
  //         : `https://restcountries.com/v2/all`;

  //       const response = await fetch(url);
  //       const data = await response.json();

  //       setCountries(data);
  //       setLoading(false);
  //     }

  //     fetchCountries();
  //   }, [region, setCountries]);

  return (
    <div className="flex items-center justify-between mb-10">
      <label className="input">
        <svg
          className="h-[1em] opacity-50"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
        >
          <g
            strokeLinejoin="round"
            strokeLinecap="round"
            strokeWidth="2.5"
            fill="none"
            stroke="currentColor"
          >
            <circle cx="11" cy="11" r="8"></circle>
            <path d="m21 21-4.3-4.3"></path>
          </g>
        </svg>
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          type="search"
          required
          placeholder="search for a country..."
        />
      </label>
      <select
        onChange={(e) => setRegion(e.target.value)}
        className="select w-44 "
      >
        {REGIONS.map((region) => (
          <option key={region} value={region.toLowerCase()}>
            {region}
          </option>
        ))}
      </select>
    </div>
  );
};

export default Search;
