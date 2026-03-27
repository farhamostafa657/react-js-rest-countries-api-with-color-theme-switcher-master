import { useCountries } from "../contexts/CountriesContext";

function Pagination() {
  const { currentPage, setCurrentPage, totalPages } = useCountries();

  function nextPage() {
    if (currentPage < totalPages) {
      setCurrentPage((p) => p + 1);
    }
  }

  function prevPage() {
    if (currentPage > 1) {
      setCurrentPage((p) => p - 1);
    }
  }

  return (
    <div
      style={{
        display: "flex",
        gap: "10px",
        justifyContent: "center",
        marginTop: "20px",
      }}
    >
      <button onClick={prevPage}>Prev</button>

      <span>
        Page {currentPage} of {totalPages}
      </span>

      <button onClick={nextPage}>Next</button>
    </div>
  );
}

export default Pagination;
