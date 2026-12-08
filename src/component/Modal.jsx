
import styles from "./Modal.module.css";

function Modal({ message, onConfirm, onCancel }) {
  return (
    <div className={styles.overlay} onClick={onCancel}>
          <div className={styles.modal} onClick={(e)=> e.stopPropagation()}>
              <p>{message}</p>
              <div className={styles.buttons}>
                  <button className={styles.confirm} onClick={onConfirm}> Confirm </button>
                  <button className={styles.cancel} onClick={onCancel}> Cancle </button>
              </div>
      </div>
    </div>
  )
}

export default Modal
