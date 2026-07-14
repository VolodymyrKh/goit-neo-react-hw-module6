# Phonebook — goit-neo-react-hw-module6

A contacts phonebook application built with React and Vite, with global state
managed by **Redux Toolkit**. This is a refactor of the module 3 phonebook —
local React state was replaced with a Redux store, and contacts are persisted to
`localStorage` via **Redux Persist**.

## Features

- Display a list of contacts.
- Add a new contact through a form built with **Formik** and validated with **Yup**
  (each field is required, min 3 / max 50 characters; number accepts digits and
  dashes only).
- Filter contacts by name (case-insensitive search).
- Delete a contact.
- Contacts persist between page reloads via Redux Persist (`localStorage`).

## Tech stack

- [React](https://react.dev/) + [Vite](https://vite.dev/)
- [Redux Toolkit](https://redux-toolkit.js.org/) — state management
- [React Redux](https://react-redux.js.org/) — React bindings (`useSelector` / `useDispatch`)
- [Redux Persist](https://github.com/rt2zz/redux-persist) — persisting the store to `localStorage`
- [Formik](https://formik.org/) — forms
- [Yup](https://github.com/jquense/yup) — validation
- [nanoid](https://github.com/ai/nanoid) — id generation
- CSS Modules for styling

## State management

The Redux store is split into two slices:

```
{
  contacts: { items: [] },
  filters:  { name: "" }
}
```

### `src/redux/`

- **`store.js`** — configures the store with `configureStore`. The contacts
  reducer is wrapped in `persistReducer` (only the `items` field is persisted via
  a `whitelist`), and a `persistor` is created with `persistStore` for the
  `PersistGate`.
- **`contactsSlice.js`** — `contacts` slice.
  Actions: `addContact` (uses a `prepare` callback to attach a `nanoid` id),
  `deleteContact` (removes a contact by id).
- **`filtersSlice.js`** — `filters` slice.
  Action: `changeFilter` (updates the `name` filter value).
- **`selectors.js`** — memo-free selectors: `selectContacts`, `selectNameFilter`.

Components read state with `useSelector` and dispatch actions with `useDispatch`;
none of them receive data through props except `Contact`, which is given its
single contact object by `ContactList`.

## Components

- `App` — root component; composes the UI, holds no state.
- `ContactForm` — form for adding a contact; dispatches `addContact` on submit.
- `SearchBox` — controlled input; reads the filter via `useSelector` and dispatches
  `changeFilter` on change.
- `ContactList` — selects contacts and the filter, computes the visible list, and
  renders the items.
- `Contact` — a single contact item; dispatches `deleteContact` on click.

## Scripts

```bash
npm install     # install dependencies
npm run dev     # start the dev server
npm run build   # build for production
npm run preview # preview the production build
npm run lint    # run ESLint
```