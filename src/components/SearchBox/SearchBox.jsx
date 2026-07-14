import { useId } from "react";
import css from "./SearchBox.module.css";

function SearchBox({ value, onChange }) {
  const fieldId = useId();

  return (
    <div className={css.box}>
      <label htmlFor={fieldId} className={css.label}>
        Find contacts by name
      </label>
      <input
        type="text"
        id={fieldId}
        className={css.input}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </div>
  );
}

export default SearchBox;
