import { create } from "zustand";

type CountryStore = {
  countries: any[];
  setCountries: (countries: any[]) => void;
};

const useCountryStore = create<CountryStore>((set) => ({
  countries: [],
  setCountries: (countries) => set({ countries }),
}));

export default useCountryStore;
