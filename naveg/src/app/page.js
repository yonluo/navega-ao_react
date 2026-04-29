import Link from "next/link";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.titulo}>Navegação React</h1>
        <div className={styles.buttons}>
          <Link href="/frontend" className={`${styles.btn} ${styles.btnFrontend}`}>
            Front-end
          </Link>
          <Link href="/nodejs" className={`${styles.btn} ${styles.btnBackend}`}>
            Back-end
          </Link>
          <Link href="/mobile" className={`${styles.btn} ${styles.btnMobile}`}>
            Mobile
          </Link>
        </div>
      </header>
      <main className={styles.main}>
        <h2 className={styles.bem_vindo}>
          Seja bem-vindo ao exemplo de navegação no React
        </h2>
      </main>
    </div>
  );
}
