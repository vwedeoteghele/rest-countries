import React from "react";
import Header from "./Header";
import { Link, useParams } from "react-router-dom";
import countriesRaw from "./data.json";

function normalizeApiCountries(api: any[]): Country[] {
  return api.map((c) => ({
    name: c.name,
    topLevelDomain: c.topLevelDomain ?? [],
    borders: c.borders ?? [],
    alpha2Code: c.alpha2Code,
    alpha3Code: c.alpha3Code,
    callingCodes: c.callingCodes ?? [],
    capital: c.capital ?? "",
    altSpellings: c.altSpellings ?? [],
    subregion: c.subregion ?? "",
    region: c.region ?? "",
    population: c.population ?? 0,
    latlng: c.latlng ?? [],
    demonym: c.demonym ?? "",
    area: c.area ?? 0,
    gini: c.gini,
    timezones: c.timezones ?? [],
    nativeName: c.nativeName ?? "",
    numericCode: c.numericCode ?? "",
    flags: { svg: c.flags?.svg ?? c.flag ?? "", png: c.flags?.png ?? "" },
    currencies: (c.currencies ?? []).map((cur: any) => ({
      code: cur?.code ?? "",
      name: cur?.name ?? "",
      symbol: cur?.symbol ?? "",
    })),
    languages: (c.languages ?? []).map((l: any) => ({
      iso639_1: l?.iso639_1 ?? "",
      iso639_2: l?.iso639_2 ?? "",
      name: l?.name ?? "",
      nativeName: l?.nativeName ?? "",
    })),
    translations: c.translations ?? {},
    flag: c.flag ?? c.flags?.svg ?? "",
    regionalBlocs: (c.regionalBlocs ?? []).map((rb: any) => ({
      acronym: rb.acronym ?? "",
      name: rb.name ?? "",
      otherNames: rb.otherNames ?? [], // make sure otherNames exists
    })),
    cioc: c.cioc,
    independent: c.independent ?? false,
  }));
}

const countries: Country[] = normalizeApiCountries(countriesRaw);

// types/country.ts
export type Country = {
  name: string;
  topLevelDomain: string[];
  borders: string[];
  alpha2Code: string;
  alpha3Code: string;
  callingCodes: string[];
  capital?: string;
  altSpellings?: string[];
  subregion: string;
  region: string;
  population: number;
  latlng: number[];
  demonym: string;
  area: number;
  gini?: number; // optional
  timezones: string[];
  nativeName: string;
  numericCode: string;
  flags: {
    svg: string;
    png: string;
  };
  currencies?: {
    code: string;
    name: string;
    symbol: string;
  }[];
  languages: {
    iso639_1: string;
    iso639_2: string;
    name: string;
    nativeName: string;
  }[];
  regionalBlocs?: {
    acronym: string;
    name: string;
    otherNames?: string[]; // <- made optional
  }[];
  cioc?: string; // optional
  independent?: boolean; // optional
};

const CountryPage = () => {
  function findCountryByAlpha3(
    countries: Country[],
    code: string
  ): Country | undefined {
    return countries.find((country) => country.alpha3Code === code);
  }

  const params = useParams();
  const country = findCountryByAlpha3(countries, params.code ?? "NZ");
  console.log(country);

  console.log(params);

  return (
    <div className="min-h-screen">
      <Header />
      <div className="max-w-7xl min-h-screen px-12 mx-auto mb-20 md:mb-0 dark:text-gray-200">
        <div className="py-8">
          <Link to="/">
            <button className="btn md:w-32 shadow-2xl bg-gray-200">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="size-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18"
                />
              </svg>
              Back
            </button>
          </Link>
        </div>
        <div className="flex flex-col md:flex-row md:justify-between gap-6 md:gap-24  ">
          <img
            src={country?.flags.svg}
            alt=""
            className="md:w-1/2 object-cover w-full h-auto"
          />
          <div className="md:w-1/2">
            <h2 className="text-2xl font-bold my-4">{country?.name}</h2>
            <div className="flex flex-col md:flex-row md:justify-between gap-6 mb-8 md:mb-16">
              <div className="md:w-1/2 ">
                <p>
                  <span className="font-semibold text-md">Native name:</span>{" "}
                  <span className="text-sm text-gray-700 dark:text-gray-200">
                    {country?.nativeName ? (
                      <span>{country.nativeName}</span>
                    ) : (
                      <span>No native name</span>
                    )}
                  </span>
                </p>
                <p>
                  <span className="font-semibold text-md">Population:</span>{" "}
                  <span className="text-sm text-gray-700 dark:text-gray-200">
                    {country?.population.toLocaleString()}
                  </span>
                </p>
                <p>
                  <span className="font-semibold text-md">Region:</span>{" "}
                  <span className="text-sm text-gray-700 dark:text-gray-200">
                    {country?.region}
                  </span>
                </p>
                <p>
                  <span className="font-semibold text-md">Sub-region:</span>{" "}
                  <span className="text-sm text-gray-700 dark:text-gray-200">
                    {country?.subregion}
                  </span>
                </p>
                <p>
                  <span className="font-semibold text-md">Capital:</span>{" "}
                  <span className="text-sm text-gray-700 dark:text-gray-200">
                    {country?.capital}
                  </span>
                </p>
              </div>
              <div className="md:w-1/2">
                <p>
                  <span className="font-semibold text-md">
                    Top level domain:
                  </span>{" "}
                  <span className="text-sm text-gray-700 dark:text-gray-200">
                    {country?.topLevelDomain[0]}
                  </span>
                </p>
                <p>
                  <span className="font-semibold text-md">Currency:</span>{" "}
                  <span className="text-sm text-gray-700 dark:text-gray-200">
                    {country?.currencies?.[0]?.name ?? "N/A"}
                  </span>
                </p>
                <p>
                  <span className="font-semibold text-md">Languages:</span>{" "}
                  <span className="text-sm text-gray-700 dark:text-gray-200">
                    {country?.languages.map((language, index, array) => (
                      <span className="mr-0.5 dark:text-gray-200">
                        {language.name}
                        {index < array.length - 1 && ", "}
                      </span>
                    ))}
                  </span>
                </p>
              </div>
            </div>
            <h2>
              <span className="font-semibold">Border countries:</span>{" "}
              {country?.borders.length == 0 && (
                <span className="text-sm text-gray-900 dark:text-gray-200">
                  Island nation
                </span>
              )}
              {country?.borders.map((border) => (
                <button className="btn btn-sm m-1 text-xs bg-gray-200 shadow-md text-gray-700 dark:text-gray-900 inline-block ">
                  {border}
                </button>
              )) ?? "N/A"}
            </h2>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CountryPage;
