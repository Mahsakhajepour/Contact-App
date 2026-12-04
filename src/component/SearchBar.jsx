import styles from "./SearchBar.module.css";
function SearchBar({ search, setSearch , toggleForm,selectAllHandler}) {
  return (
    <div className={styles.search}>
      <input
        type="text"
        onChange={(e) => setSearch(e.target.value)}
        value={search}
        placeholder="Search..."
      />
      <button onClick={toggleForm}>➕</button>
      <button onClick={selectAllHandler}>✔</button>
    </div>
  );
}

export default SearchBar;
