import Modal from "./Modal";
import EditModal from "./EditModal";
import SearchBar from "./SearchBar";
import ContactsList from "./ContactsList";
import ContactForm from "./ContactForm";
import styles from "./Contacts.module.css";
import { useContacts } from "../context/ContactsContext";

function Contacts() {
  const {
    message,
    showForm,
    addContact,
    updateContact,
    selectedIds,
    deleteSelectHandler,
    pendingDelete,
    setPendingDelete,
    confirmDelete,
    edit,
    cancelEdit,
  } = useContacts();

  return (
    <div className={styles.container}>
      {message && <div className={styles.toast}>{message}</div>}
      <SearchBar />
      {showForm && (
        <ContactForm
          boxed
          resetOnSuccess
          submitText="Add Contact"
          onSubmit={addContact}
        />
      )}
      <ContactsList />
      {selectedIds.length > 0 && (
        <button className={styles.deletebutton} onClick={deleteSelectHandler}>
          Delete Selected
        </button>
      )}
      {pendingDelete && (
        <Modal
          message={
            pendingDelete.type === "single"
              ? "Are you sure you want to delete?"
              : "Are you sure you want to delete the selected contacts?"
          }
          onConfirm={confirmDelete}
          onCancel={() => setPendingDelete(null)}
        />
      )}
      {edit && (
        <EditModal
          contact={edit}
          onSave={updateContact}
          onCancel={cancelEdit}
        />
      )}
    </div>
  );
}

export default Contacts;
