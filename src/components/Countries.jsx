import { useCountries } from "../contexts/CountriesContext";
import CountryDetail from "./CountryDetail";
import Loader from "./Loader";
import styles from "./Countries.module.css"

function Countries() {
  const { countries, isloading } = useCountries();

  if (isloading) return <Loader />;

  return (
    <div className={styles.countryBox}>
      {countries.map((country) => (
        <div>{<CountryDetail key={country.id} country={country} />}</div>
      ))}
    </div>
  );
}

export default Countries;
