import { CiSearch } from "react-icons/ci";
import styles from "./Search.module.css";
import { useCountries } from "../contexts/CountriesContext";
import { useEffect, useRef } from "react";

function Search() {
  const inputEl = useRef(null);
  const { query, setQuery, setCurrentPage } = useCountries();

  useEffect(() => {
    function callBack(e) {
      if (e.code == "Enter") {
        if (document.activeElement === inputEl.current) return;
        inputEl.current.focus();
        setQuery("");
      }
    }
    document.addEventListener("keydown", callBack);
    return function () {
      document.removeEventListener("keydown", callBack);
    };
  }, [setQuery]);

  return (
    <div className={styles.searchBox}>
      <span className={styles.searchIcon}>
        <CiSearch />
      </span>
      <input
        ref={inputEl}
        className={styles.seachInput}
        type="text"
        placeholder="Search for a country..."
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setCurrentPage(1);
        }}
      />
    </div>
  );
}

export default Search;
