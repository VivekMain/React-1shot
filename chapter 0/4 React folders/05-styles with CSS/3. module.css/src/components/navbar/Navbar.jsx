import styles from "./Navbar.module.css";

let Navbar = () => {
  return (
    <nav className={styles.navbar}>

      <div>
        <h2 className={styles.logo}>MyApp</h2>
      </div>

      <div className={styles["nav-Center"]}>
        <a href="#">Home</a>
        <a href="#">About</a>
        <a href="#">Services</a>
      </div>

      <div>
        <button >Contact</button>
      </div>

    </nav>
  );
}

export default Navbar;