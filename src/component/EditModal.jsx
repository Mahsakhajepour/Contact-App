import ContactForm from "./ContactForm";
import styles from "./Modal.module.css";

function EditModal({ contact, onSave, onCancel }) {
  return (
    <div className={styles.overlay} onClick={onCancel}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <ContactForm
          defaultValues={contact}
          submitText="Save"
          onSubmit={onSave}
          onCancel={onCancel}
        />
      </div>
    </div>
  );
}

export default EditModal;
