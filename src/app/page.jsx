import Image from "next/image";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h3 className={styles.logo}>
          Wiki <span>Tech</span>
        </h3>
        <nav className={styles.nav}>
          <ul>
            <li>
              <a href="/frontend">Frontend</a>
            </li>
            <li>
              <a href="/backend">Backend</a>
            </li>
            <li>
              <a href="/devops">DevOps</a>
            </li>
          </ul>
        </nav>
      </header>
      <div className={styles.main}>
        <div className={styles.content}>
          <h1>Mini Wiki Tech Guia de FrameWorks</h1>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Quae eaque
            vel voluptatum! Accusantium, commodi repellat! Magni assumenda
            nihil!
          </p>
        </div>
        <div className={styles.image}>
          <Image
            src="/logoReact.png"
            alt="Logo react"
            width={600}
            height={600}
            className={styles.techImage}
          />
        </div>
      </div>
      <div className={styles.categoriesSection}>
        <h2>Categorias</h2>
        <div className={styles.categories}>
          <div className={styles.category}>
            <h2 className={styles.miniLogo}>Mini Wiki Tech</h2>
            <h3>Framework e Meta-framework</h3>
            <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit.</p>
            <a href="/frontend" className={styles.categoryButton}>Saber Mais</a>
          </div>
          <div className={styles.category}>
            <h2 className={styles.miniLogo}>Mini Wiki Tech</h2>
            <h3>Biblioteca de Estilos</h3>
            <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit.</p>
            <a href="/frontend" className={styles.categoryButton}>Saber Mais</a>
          </div>
          <div className={styles.category}>
            <h2 className={styles.miniLogo}>Mini Wiki Tech</h2>

            <h3>Next.js 15</h3>
            <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit.</p>
            <a href="/frontend" className={styles.categoryButton}>Saber Mais</a>
          </div>
          <div className={styles.category}>
            <h2 className={styles.miniLogo}>Mini Wiki Tech</h2>
            <h3>Arquivos especiais</h3>
            <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit.</p>
            <a href="/frontend" className={styles.categoryButton}>Saber Mais</a>
          </div>
        </div>
      </div>
    </div>
  );
}
