import ContactItem from "./ContactItem";
import styles from "./ContactsList.module.css";
import { useContacts } from "../context/ContactsContext";

function ContactsList() {
  const { filteredContacts, loading, error } = useContacts();

  if (loading) return <p className={styles.message}>Loading...</p>;
  if (error) return <p className={styles.message}>{error}</p>;

  return (
    <div className={styles.container}>
      <h3>Contact List</h3>
      {filteredContacts.length ? (
        <ul className={styles.contacts}>
          {filteredContacts.map((contact) => (
            <ContactItem key={contact.id} data={contact} />
          ))}
        </ul>
      ) : (
        <p className={styles.message}>No Contacts Yet!</p>
      )}
    </div>
  );
}

export default ContactsList;
