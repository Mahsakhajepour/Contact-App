import styles from "./Layout.module.css";

function Layout({children}) {
  return (
    <>
    <header className={styles.header}>
      <h1>Contact App</h1>
      <p><a href="https://botostart.ir">Botostart</a></p>
    </header>
    {children}
    <footer className={styles.footer}><p>BootCamp | React Course</p></footer>
    </>
  )
}

export default Layout;
