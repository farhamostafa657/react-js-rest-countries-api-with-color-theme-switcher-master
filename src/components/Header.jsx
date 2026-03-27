import { FaMoon } from "react-icons/fa6";
import styles from "./Header.module.css";
import { useTheme } from "../contexts/ThemeContext";
import { IoSunnyOutline } from "react-icons/io5";

function Header() {
  const { darkMode, toggleTheme } = useTheme();

  return (
    <div className={styles.headerBox}>
      <h2 className={styles.headreWords}>Where in the world?</h2>

      <button onClick={toggleTheme} className={styles.darkMode}>
        <span>{darkMode ? <FaMoon /> : <IoSunnyOutline />}</span>
        {darkMode ? "Dark Mode" : "Light Mode"}
      </button>
    </div>
  );
}

export default Header;
