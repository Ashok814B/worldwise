import styles from "./CountryItem.module.css";

function CountryItem({ Country }) {
  return (
    <li className={styles.countryItem}>
      <span>{Country.emoji}</span>
      <span>{Country.country}</span>
    </li>
  );
}

export default CountryItem;
