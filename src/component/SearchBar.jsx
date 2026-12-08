import styles from "./SearchBar.module.css";
import { useContacts } from "../context/ContactsContext";

function SearchBar() {
  const { search, setSearch, toggleForm, selectAllHandler } = useContacts();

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
