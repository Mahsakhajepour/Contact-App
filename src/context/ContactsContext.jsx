import {
  createContext,
  useContext,
  useEffect,
  useReducer,
  useState,
} from "react";
import { contactsReducer, initialState } from "./contactsReducer";

const API = "http://localhost:3000/contacts";
const jsonHeaders = { "Content-Type": "application/json" };

const ContactsContext = createContext(null);

export function ContactsProvider({ children }) {
  const [state, dispatch] = useReducer(contactsReducer, initialState);
  const { contacts, loading, error } = state;

  const [showForm, setShowForm] = useState(false);
  const [pendingDelete, setPendingDelete] = useState(null);
  const [selectedIds, setSelectIds] = useState([]);
  const [edit, setEdit] = useState(null); // خود مخاطبِ در حال ویرایش
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");

  // دریافت لیست از API
  useEffect(() => {
    fetch(API)
      .then((res) => {
        if (!res.ok) throw new Error();
        return res.json();
      })
      .then((data) => dispatch({ type: "FETCH_SUCCESS", payload: data }))
      .catch(() =>
        dispatch({
          type: "FETCH_ERROR",
          payload: "Failed to load contacts. Is json-server running?",
        }),
      );
  }, []);

  const showMessage = (text) => {
    setMessage(text);
    setTimeout(() => setMessage(""), 3000);
  };

  // افزودن (خروجی true/false می‌ده تا فرم بدونه موفق بوده یا نه)
  const addContact = async (data) => {
    try {
      const res = await fetch(API, {
        method: "POST",
        headers: jsonHeaders,
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error();
      const saved = await res.json();
      dispatch({ type: "ADD_CONTACT", payload: saved });
      showMessage("Contact added successfully");
      setShowForm(false);
      return true;
    } catch {
      showMessage("Something went wrong. Please try again.");
      return false;
    }
  };

  // ویرایش
  const updateContact = async (data) => {
    try {
      const updated = { ...edit, ...data };
      const res = await fetch(`${API}/${edit.id}`, {
        method: "PUT",
        headers: jsonHeaders,
        body: JSON.stringify(updated),
      });
      if (!res.ok) throw new Error();
      const saved = await res.json();
      dispatch({ type: "EDIT_CONTACT", payload: saved });
      showMessage("Contact updated successfully");
      setEdit(null);
      return true;
    } catch {
      showMessage("Something went wrong. Please try again.");
      return false;
    }
  };

  const removeContact = async (id) => {
    try {
      const res = await fetch(`${API}/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error();
      dispatch({ type: "DELETE_CONTACT", payload: id });
      setSelectIds((ids) => ids.filter((item) => item !== id));
      if (edit && edit.id === id) setEdit(null);
      showMessage("Contact deleted");
    } catch {
      showMessage("Delete failed. Please try again.");
    }
  };

  const removeSelected = async () => {
    try {
      const results = await Promise.all(
        selectedIds.map((id) => fetch(`${API}/${id}`, { method: "DELETE" })),
      );
      if (results.some((res) => !res.ok)) throw new Error();
      dispatch({ type: "DELETE_SELECTED_CONTACTS", payload: selectedIds });
      setSelectIds([]);
      showMessage("Selected contacts deleted");
    } catch {
      showMessage("Delete failed. Please try again.");
    }
  };

  const deleteHandler = (id) => setPendingDelete({ type: "single", id });
  const deleteSelectHandler = () => setPendingDelete({ type: "selected" });

  const confirmDelete = () => {
    if (pendingDelete.type === "single") {
      removeContact(pendingDelete.id);
    } else if (pendingDelete.type === "selected") {
      removeSelected();
    }
    setPendingDelete(null);
  };

  const selectAllHandler = () => {
    if (selectedIds.length === contacts.length) {
      setSelectIds([]);
    } else {
      setSelectIds(contacts.map((c) => c.id));
    }
  };

  const toggleHandler = (id) => {
    if (selectedIds.includes(id)) {
      setSelectIds(selectedIds.filter((item) => item !== id));
    } else {
      setSelectIds([...selectedIds, id]);
    }
  };

  const editHandler = (id) => {
    const selected = contacts.find((c) => c.id === id);
    setEdit(selected);
  };

  const cancelEdit = () => setEdit(null);
  const toggleForm = () => setShowForm((prev) => !prev);

  const filteredContacts = contacts.filter((c) =>
    `${c.name} ${c.lastName} ${c.email} ${c.phone}`
      .toLowerCase()
      .includes(search.toLowerCase()),
  );

  return (
    <ContactsContext.Provider
      value={{
        filteredContacts,
        loading,
        error,
        selectedIds,
        edit,
        search,
        setSearch,
        showForm,
        message,
        pendingDelete,
        setPendingDelete,
        addContact,
        updateContact,
        deleteHandler,
        deleteSelectHandler,
        confirmDelete,
        selectAllHandler,
        toggleHandler,
        editHandler,
        cancelEdit,
        toggleForm,
      }}
    >
      {children}
    </ContactsContext.Provider>
  );
}

export function useContacts() {
  const context = useContext(ContactsContext);
  if (!context) {
    throw new Error("useContacts must be used inside ContactsProvider");
  }
  return context;
}
