import { Link } from "react-router-dom";
import styles from "./CountryDetail.module.css"


function CountryDetail({ country }) {
  return (
    <Link to={`/detail/${country.id}`}   className={ styles.countryBox}>
      <span className={styles.imgBox}><img src={country.flags.png} alt={country.flags.png} /></span>
      
      <div className={styles.details}>
        <p className={styles.countryName}>{country.name}</p>
        <div className={styles.info} >
            <p>population:{country.population}</p>
        <p>Region:{country.region}</p>
        <p>Capital:{country.capital}</p>
        </div>
      </div>
    </Link>
  );
}

export default CountryDetail;
