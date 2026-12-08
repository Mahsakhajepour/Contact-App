# Contact App

A contact management app built with React as a bootcamp project.
Contacts are stored through a mock REST API (json-server).

## Features

- Add, edit and delete contacts
- Select one, several or all contacts and delete them together
- Search by name, last name, email or phone
- Confirmation modal before deleting
- Form validation with clear error messages
- Loading and error states for API requests
- Success and error toast messages

## Tech Stack

- React (Vite)
- Context API + `useReducer` (Flux architecture)
- react-hook-form + yup (form management and validation)
- json-server (mock API)
- CSS Modules, react-icons

## Architecture

```
UI event -> handler -> API request -> dispatch(action) -> reducer -> new state -> UI
```

- `context/contactsReducer.js`: all rules for changing the contacts list
- `context/ContactsContext.jsx`: holds the state and shares data and handlers
- `component/validation.js`: yup validation schema
- `component/ContactForm.jsx`: reusable form used for both add and edit
- `component/InputField.jsx`: reusable input with error message

## Validation Rules

| Field | Rule |
|---|---|
| Name / Last name | Required, at least 2 characters |
| Email | Required, valid email format |
| Phone | Required, valid phone format |

## Getting Started

Install dependencies:

```bash
npm install
```

Run the API and the app in two separate terminals:

```bash
npm run server   # API on http://localhost:3000
npm run dev      # App on http://localhost:5173
```

## Project Structure

```
src/
├── component/
│   ├── Contacts.jsx
│   ├── ContactForm.jsx
│   ├── InputField.jsx
│   ├── EditModal.jsx
│   ├── Modal.jsx
│   ├── SearchBar.jsx
│   ├── ContactsList.jsx
│   ├── ContactItem.jsx
│   └── validation.js
├── constants/
│   └── inputs.js
├── context/
│   ├── ContactsContext.jsx
│   └── contactsReducer.js
├── layout/
│   └── Layout.jsx
├── App.jsx
└── main.jsx
db.json
```

## Screenshots

Add screenshots of the app here.

## Author

Mahsa | BootCamp React Course