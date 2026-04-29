import Link from "next/link";
import styles from "./page.module.css";

export default function MobilePage() {
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.titulo}>React Native</h1>
      </header>

      <main className={styles.main}>
        <div className={styles.card}>
          <p className={styles.descricao}>
            React Native é um framework de desenvolvimento de aplicativos móveis que permite a criação de aplicativos nativos usando JavaScript e React. Ele permite o desenvolvimento de aplicativos para iOS e Android usando uma base de código compartilhada, proporcionando uma experiência de desenvolvimento eficiente e rápida.
            Com React Native, os desenvolvedores podem criar aplicativos móveis robustos e de alto desempenho de forma simplificada.
          </p>

          <a
            className={styles.mobileLink}
            href="https://reactnative.dev/"
            target="_blank"
            rel="noreferrer"
          >
            Guia de Mobile
          </a>

          <Link href="/" className={styles.voltarbnt}>
            Voltar
          </Link>
        </div>
      </main>
    </div>
  );
}
