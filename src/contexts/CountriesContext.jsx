import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";

const CountriesContext = createContext();
const Base_URL = "http://localhost:3000/countries";
function CountriesContextProvieder({ children }) {
  const [countries, setCountries] = useState([]);
  const [isloading, setIsloading] = useState(false);
  const [query, setQuery] = useState("");
  const [error, setError] = useState("");
  const [regionSelected, setRegionSelected] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const countriesPerPage = 8;

  useEffect(() => {
    const controller = new AbortController();
    async function fetchData() {
      try {
        setIsloading(true);
        setError("");
        const res = await fetch(Base_URL, { signal: controller.signal });
        if (!res.ok)
          throw new Error("Something went wrong with fetching movies");
        const data = await res.json();

        setCountries(data);
        setIsloading(false);
      } catch (err) {
        if (err.name !== "AbortError") {
          console.log(err.message);
          setError(err.message);
        }
      } finally {
        setIsloading(false);
      }
    }
    fetchData();
  }, []);

  const filteredCountries =
    query.trim().length < 3
      ? countries
      : countries.filter((country) =>
          country.name.toLowerCase().includes(query.toLowerCase()),
        );

  const filterRegion =
    regionSelected === ""
      ? filteredCountries
      : filteredCountries.filter((country) =>
          country.region.toLowerCase().includes(regionSelected.toLowerCase()),
        );

  const indexOfLastCountry = currentPage * countriesPerPage;
  const indexOfFirstCountry = indexOfLastCountry - countriesPerPage;

  const currentCountries = filterRegion.slice(
    indexOfFirstCountry,
    indexOfLastCountry,
  );
  const totalPages = Math.ceil(filterRegion.length / countriesPerPage);

  const value = useMemo(() => {
    return {
      countries: currentCountries,
      error,
      isloading,
      query,
      setQuery,
      regionSelected,
      setRegionSelected,
      currentPage,
      setCurrentPage,
      totalPages,
    };
  }, [currentCountries,isloading,error,currentPage,query,regionSelected,totalPages]);
  return (
    <CountriesContext.Provider value={value}>
      {children}
    </CountriesContext.Provider>
  );
}

function useCountries() {
  const context = useContext(CountriesContext);
  if (context === undefined) {
    throw new Error(
      "useContries was declared outside the CountriesContextProvieder",
    );
  }

  return context;
}

export { CountriesContextProvieder, useCountries };
