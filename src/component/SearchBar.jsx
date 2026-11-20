import styles from "./SearchBar.module.css";
function SearchBar({ search, setSearch }) {
  return (
    <div className={styles.search}>
      <input
        type="text"
        onChange={(e) => setSearch(e.target.value)}
        value={search}
        placeholder="Search..."
      />
    </div>
  );
}

export default SearchBar;
localStorage.removeItem("contacts");