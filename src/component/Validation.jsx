import * as yup from "yup";

const phoneRegex = /^\+?(?:[0-9\-().\/]\s?){6,15}[0-9]$/;

export const validation = yup.object({
  name: yup
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters")
    .required("Name is required"),
  lastName: yup
    .string()
    .trim()
    .min(2, "Last name must be at least 2 characters")
    .required("Last name is required"),
  email: yup
    .string()
    .trim()
    .email("Email is not valid")
    .required("Email is required"),
  phone: yup
    .string()
    .trim()
    .matches(phoneRegex, "Phone number is not valid")
    .required("Phone is required"),
});
