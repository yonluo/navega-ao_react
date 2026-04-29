import Link from "next/link";
import styles from "./page.module.css";

export default function FrontendPage() {
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.titulo}>React.JS</h1>
      </header>

      <main className={styles.main}>
        <div className={styles.card}>
          <p className={styles.descrição}>
            O React.js é uma biblioteca JavaScript utilizada para construir interfaces de usuário interativas e eficientes.
            Ele é amplamente adotado devido à sua abordagem baseada em componentes e à facilidade de criar aplicativos escaláveis.
            O React permite o desenvolvimento de Single Page Applications (SPAs) de forma eficiente e flexível.
          </p>

          <a
            className={styles. reactLink}
            href="https://react.dev/"
            target="_blank"
            rel="noreferrer"
          >
            Guia de Front-end
          </a>

          <Link href="/" className={styles.voltarbnt}>
            Voltar
          </Link>
        </div>
      </main>
    </div>
  );
}
