import { useEffect, useState } from "react";
import { v4 } from "uuid";
import Modal from "./Modal";
import SearchBar from "./SearchBar";
import ContactsList from "./ContactsList";
import inputs from "../constants/inputs";
import styles from "./Contacts.module.css";

function Contacts() {
  const [pendingDelete, setPendingDelete] = useState(null);
  const [selectedIds, setSelectIds] = useState([]);
  const [edit, setEdit] = useState(null);
  const [search, setSearch] = useState("");
  const [contacts, setContacts] = useState(
    () => JSON.parse(localStorage.getItem("contacts")) || [],
  );
  const [alert, setAlert] = useState("");
  const [contact, setContact] = useState({
    id: "",
    name: "",
    lastName: "",
    email: "",
    phone: "",
  });

  useEffect(() => {
    localStorage.setItem("contacts", JSON.stringify(contacts));
  }, [contacts]);

  const changeHandler = (e) => {
    const name = e.target.name;
    const value = e.target.value;
    setContact((contact) => ({ ...contact, [name]: value }));
  };

  const addHandler = () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^\+?(?:[0-9\-().\/]\s?){6,15}[0-9]$/;

    if (
      !contact.name.trim() ||
      !contact.lastName.trim() ||
      !contact.email.trim() ||
      !contact.phone.trim()
    ) {
      setAlert("Please enter valid data!");
      return;
    }
    if (!emailRegex.test(contact.email)) {
      setAlert("Email is not valid!");
      return;
    }
    if (!phoneRegex.test(contact.phone)) {
      setAlert("Phone number is not valid!");
      return;
    }
    setAlert("");
    if (edit) {
      const newContacts = contacts.map((item) =>
        item.id === edit ? contact : item,
      );
      setContacts(newContacts);
    } else {
      const newContact = { ...contact, id: v4() };
      setContacts((contacts) => [...contacts, newContact]);
    }
    setEdit(null);
    setContact({
      id: "",
      name: "",
      lastName: "",
      email: "",
      phone: "",
    });
  };

  const removeContact = (id) => {
    setContacts(contacts.filter((contact) => contact.id !== id));
    setSelectIds(selectedIds.filter((item) => item !== id));
    if (id === edit) {
      setEdit(null);
      setContact({ id: "", name: "", lastName: "", email: "", phone: "" });
    }
  };
  const deleteHandler = (id) => {
    setPendingDelete({ type: "single", id });
  };

  const removeSelected = () => {
    const newContacts = contacts.filter(
      (contact) => !selectedIds.includes(contact.id),
    );
    setContacts(newContacts);
    setSelectIds([]);
  };
  const confirmDelete = () => {
    if (pendingDelete.type === "single") {
      removeContact(pendingDelete.id);
    } else if (pendingDelete.type === "selected") {
      removeSelected();
    }
    setPendingDelete(null);
  };
  const deleteSelectHandler = () => {
    setPendingDelete({ type: "selected" });
  };
  const toggleHandler = (id) => {
    if (selectedIds.includes(id)) {
      setSelectIds(selectedIds.filter((item) => item !== id));
    } else {
      setSelectIds([...selectedIds, id]);
    }
  };

  const editHandler = (id) => {
    const selected = contacts.find((contact) => contact.id === id);
    setContact(selected);
    setEdit(id);
  };

  const filteredContacts = contacts.filter((contact) =>
    `${contact.name} ${contact.lastName} ${contact.email} ${contact.phone}`
      .toLowerCase()
      .includes(search.toLowerCase()),
  );

  return (
    <div className={styles.container}>
      <div className={styles.form}>
        {inputs.map((input, index) => (
          <input
            key={index}
            type={input.type}
            placeholder={input.placeholder}
            name={input.name}
            value={contact[input.name]}
            onChange={changeHandler}
          />
        ))}
        <button onClick={addHandler}>Add Contact</button>
      </div>
      <div className={styles.alert}>{alert && <p>{alert}</p>}</div>
      <SearchBar search={search} setSearch={setSearch} />
      <ContactsList
        contacts={filteredContacts}
        deleteHandler={deleteHandler}
        editHandler={editHandler}
        selectedIds={selectedIds}
        toggleHandler={toggleHandler}
      />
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
    </div>
  );
}

export default Contacts;
