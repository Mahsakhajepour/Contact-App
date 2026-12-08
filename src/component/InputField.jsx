import styles from "./InputField.module.css";

function InputField({ type, name, placeholder, register, error }) {
  return (
    <div className={styles.field}>
      <input
        type={type}
        placeholder={placeholder}
        className={error ? styles.invalid : ""}
        {...register(name)}
      />
      {error && <p className={styles.error}>{error.message}</p>}
    </div>
  );
}

export default InputField;
