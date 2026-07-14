import { useId } from "react";
import { useDispatch, useSelector } from "react-redux";
import { changeFilter } from "../../redux/filtersSlice";
import { selectNameFilter } from "../../redux/selectors";
import css from "./SearchBox.module.css";

function SearchBox() {
  const dispatch = useDispatch();
  const filter = useSelector(selectNameFilter);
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
        value={filter}
        onChange={(event) => dispatch(changeFilter(event.target.value))}
      />
    </div>
  );
}

export default SearchBox;
