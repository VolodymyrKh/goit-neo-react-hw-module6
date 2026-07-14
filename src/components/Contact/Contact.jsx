import { useDispatch } from "react-redux";
import { FiUser, FiPhone } from "react-icons/fi";
import { deleteContact } from "../../redux/contactsSlice";
import css from "./Contact.module.css";

function Contact({ contact: { id, name, number } }) {
  const dispatch = useDispatch();

  return (
    <div className={css.card}>
      <div className={css.info}>
        <p className={css.row}>
          <FiUser className={css.icon} />
          <span>{name}</span>
        </p>
        <p className={css.row}>
          <FiPhone className={css.icon} />
          <span>{number}</span>
        </p>
      </div>
      <button
        type="button"
        className={css.button}
        onClick={() => dispatch(deleteContact(id))}
      >
        Delete
      </button>
    </div>
  );
}

export default Contact;
