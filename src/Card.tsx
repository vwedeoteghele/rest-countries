import React from "react";

type countryCard = {
  name: string;
  capital: string | undefined;
  population: number;
  region: string;
  flag: string;
};

const Card: React.FC<countryCard> = ({
  name,
  capital,
  population,
  region,
  flag,
}) => {
  return (
    <div className="card bg-base-100 w-64 shadow-2xl  bg-white dark:bg-gray-800 dark:text-gray-200">
      <figure className="h-1/2">
        <img
          src={flag}
          alt="Shoes"
          className="object-cover h-full aspect-[16/10]"
        />
      </figure>
      <div className="card-body">
        <h2 className="card-title">{name}</h2>
        <p className="">
          <span className="font-semibold">Population:</span>{" "}
          {population.toLocaleString()}
        </p>
        <p>
          <span className="font-semibold">Region:</span> {region}
        </p>
        <p>
          <span className="font-semibold">Capital:</span> {capital}
        </p>
      </div>
    </div>
  );
};

export default Card;
