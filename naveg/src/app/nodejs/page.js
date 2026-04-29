import Link from "next/link";
import styles from "./page.module.css";

export default function NodejsPage() {
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.titulo}>Node.JS</h1>
      </header>

      <main className={styles.main}>
        <div className={styles.card}>
          <p className={styles.descrição}>
            Node.js é uma plataforma de desenvolvimento que permite a execução de código JavaScript no lado do servidor. Baseado no motor V8 da Google Chrome, Node.js é conectado por sua eficiência e escalabilidade. É e amplamente utilizado para construir aplicativos web, APIs e serviços em tempo real. Com uma vasta gama de bibliotecas e um ecossistema robusto, o Node.js é uma escolha popular para desenvolvedores que buscam criar aplicativos rápidos e escaláveis.
          </p>

          <a
            className={styles.nodeLink}
            href="https://nodejs.org/"
            target="_blank"
            rel="noreferrer"
          >
            Guia de Back-end
          </a>

          <Link href="/" className={styles.voltarbnt}>
            Voltar
          </Link>
        </div>
      </main>
    </div>
  );
}
