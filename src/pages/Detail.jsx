import { useNavigate, useParams } from "react-router-dom";
import Header from "../components/Header";
import styles from "./Detail.module.css";
import { FaLongArrowAltLeft } from "react-icons/fa";
import { useEffect, useState } from "react";
import ErrorMessage from "../components/ErrorMessage";

function Detail() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [country, setCountry] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchCountry() {
      setIsLoading(true);
      setError("");
      try {
        const res = await fetch(`http://localhost:3000/countries/${id}`);
        if (!res.ok) throw new Error("Failed to fetch country");

        const data = await res.json();
        setCountry(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    }

    fetchCountry();
  }, [id]);

  if (isLoading) return <p>Loading...</p>;
  if (error) return <ErrorMessage message={error} />;
  if (!country) return <ErrorMessage message="Country not found" />;

  const currencyNames = country.currencies?.map((c) => c.name) || [];
  const languagesNames = country.languages?.map((l) => l.name) || [];

  const regionalBlocsname =
    country.regionalBlocs?.length > 0
      ? country.regionalBlocs.map((r) => r.name)
      : [];

  return (
    <div>
      <Header />
      <div className={styles.container}>
        <button className={styles.buttonBox} onClick={() => navigate(-1)}>
          <span>
            <FaLongArrowAltLeft />
          </span>
          <span>Back</span>
        </button>

        <div className={styles.imgCont}>
          <span className={styles.imgBox}>
            <img src={country.flags.png} alt={country.name} />
          </span>

          <section className={styles.countryInfo}>
            <p>{country.name}</p>
            <div className={styles.Info}>
              <section>
                <p>Native Name</p>
                <p>Population: {country.population}</p>
                <p>Region: {country.region}</p>
                <p>Sub Region: {country.subregion}</p>
                <p>Capital: {country.capital}</p>
              </section>
              <section>
                <p>Top Level:{country.topLevelDomain}</p>
                <p>Currencies: {currencyNames.join(" , ")}</p>
                <p>Languages: {languagesNames.join(" ")}</p>
              </section>
            </div>

            <section className={styles.borderCountries}>
              Border Countries:{" "}
              {regionalBlocsname.map((border) => (
                <span key={border}>{border}</span>
              ))}
            </section>
          </section>
        </div>
      </div>
    </div>
  );
}

export default Detail;
