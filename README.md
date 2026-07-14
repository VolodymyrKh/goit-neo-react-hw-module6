# Phonebook — goit-neo-react-hw-module3

A contacts phonebook application built with React and Vite.

## Features

- Display a list of contacts.
- Add a new contact through a form built with **Formik** and validated with **Yup**
  (each field is required, min 3 / max 50 characters).
- Filter contacts by name (case-insensitive search).
- Delete a contact.
- Contacts persist between page reloads using `localStorage`.

## Tech stack

- [React](https://react.dev/) + [Vite](https://vite.dev/)
- [Formik](https://formik.org/) — forms
- [Yup](https://github.com/jquense/yup) — validation
- [nanoid](https://github.com/ai/nanoid) — id generation
- CSS Modules for styling

## Components

- `App` — root component, holds the contacts and filter state.
- `ContactForm` — form for adding a new contact.
- `SearchBox` — controlled input for filtering contacts by name.
- `ContactList` — renders the list of contacts.
- `Contact` — a single contact item with a delete button.

## Scripts

```bash
npm install    # install dependencies
npm run dev    # start the dev server
npm run build  # build for production
npm run preview # preview the production build
npm run lint   # run ESLint
```
