import Countries from "../components/Countries";
import Filter from "../components/Filter";
import Header from "../components/Header";
import Pagination from "../components/Pagination";
import Search from "../components/Search";
import styles from "./Home.module.css";

function Home() {
  return (
    <div>
      <Header />
      <div className={styles.container}>
        <div className={styles.searchFilterBox}>
          <Search />
          <Filter />
        </div>
        <Countries />
        <Pagination />
      </div>
    </div>
  );
}

export default Home;
