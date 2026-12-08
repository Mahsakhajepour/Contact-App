export const initialState = {
  contacts: [],
  loading: true,
  error: "",
};

export function contactsReducer(state, action) {
  switch (action.type) {
    case "FETCH_SUCCESS":
      return { contacts: action.payload, loading: false, error: "" };

    case "FETCH_ERROR":
      return { ...state, loading: false, error: action.payload };

    case "ADD_CONTACT":
      return { ...state, contacts: [...state.contacts, action.payload] };

    case "EDIT_CONTACT":
      return {
        ...state,
        contacts: state.contacts.map((item) =>
          item.id === action.payload.id ? action.payload : item,
        ),
      };

    case "DELETE_CONTACT":
      return {
        ...state,
        contacts: state.contacts.filter((item) => item.id !== action.payload),
      };

    case "DELETE_SELECTED_CONTACTS":
      return {
        ...state,
        contacts: state.contacts.filter(
          (item) => !action.payload.includes(item.id),
        ),
      };

    default:
      return state;
  }
}
