import { IoIosArrowDown } from "react-icons/io";
import styles from "./Filter.module.css";
import { useState } from "react";
import { useCountries } from "../contexts/CountriesContext";

function Filter() {
  const { setRegionSelected, setCurrentPage } = useCountries();

  const [isOpen, setIsOpen] = useState(false);
  function handleClick() {
    setIsOpen((open) => !open);
  }

  function handleSelect(value) {
    setRegionSelected(value);
    setCurrentPage(1);
    setIsOpen(false);
  }
  return (
    <div>
      <button onClick={handleClick} className={styles.filterButton}>
        <span>Filter by region</span>
        <span>
          <IoIosArrowDown />
        </span>
      </button>

      {isOpen && (
        <div className={styles.options}>
          <p onClick={() => handleSelect("Africa")}>Africa</p>
          <p onClick={() => handleSelect("America")}>America</p>
          <p onClick={() => handleSelect("Asia")}>Asia</p>
          <p onClick={() => handleSelect("Europe")}>Europe</p>
          <p onClick={() => handleSelect("Oceania")}>Oceania</p>
        </div>
      )}
    </div>
  );
}

export default Filter;
