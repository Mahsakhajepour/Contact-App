import styles from "./ContactItem.module.css";
import { FiEdit, FiTrash2, FiMail, FiPhone } from "react-icons/fi";
import { useContacts } from "../context/ContactsContext";

function ContactItem({ data: { id, name, lastName, email, phone } }) {
  const { deleteHandler, editHandler, toggleHandler, selectedIds } =
    useContacts();

  return (
    <li className={styles.item}>
      <input
        type="checkbox"
        checked={selectedIds.includes(id)}
        onChange={() => toggleHandler(id)}
      />
      <p>
        {name} {lastName}
      </p>
      <p>
        <span>
          <FiMail />
        </span>{" "}
        {email}
      </p>
      <p>
        <span>
          <FiPhone />
        </span>
        {phone}
      </p>
      <button onClick={() => editHandler(id)}>
        <FiEdit />
      </button>
      <button onClick={() => deleteHandler(id)}>
        <FiTrash2 />
      </button>
    </li>
  );
}

export default ContactItem;
