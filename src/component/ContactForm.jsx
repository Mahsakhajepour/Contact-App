import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import InputField from "./InputField";
import inputs from "../constants/inputs";
import { validation } from "./Validation";
import styles from "./ContactForm.module.css";

const emptyContact = { name: "", lastName: "", email: "", phone: "" };

function ContactForm({
  defaultValues = emptyContact,
  onSubmit,
  submitText = "Save",
  onCancel,
  boxed = false,
  resetOnSuccess = false,
}) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(validation),
    defaultValues,
  });

  const submitHandler = async (data) => {
    const ok = await onSubmit(data);
    if (ok && resetOnSuccess) reset(emptyContact);
  };

  return (
    <form
      className={`${styles.form} ${boxed ? styles.boxed : ""}`}
      onSubmit={handleSubmit(submitHandler)}
      noValidate
    >
      {inputs.map((input) => (
        <InputField
          key={input.name}
          type={input.type}
          name={input.name}
          placeholder={input.placeholder}
          register={register}
          error={errors[input.name]}
        />
      ))}
      <div className={styles.actions}>
        <button type="submit" className={styles.submit} disabled={isSubmitting}>
          {submitText}
        </button>
        {onCancel && (
          <button type="button" className={styles.cancel} onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default ContactForm;
