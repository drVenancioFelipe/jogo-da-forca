import React from 'react'
import styles from './Menu.module.css'
import { CONFIG } from '../data/palavras'

const NIVEIS = ['facil', 'medio', 'dificil']

const INFO = {
  facil:   { desc: 'Palavras do dia a dia',    palavras: 20 },
  medio:   { desc: 'Vocabulário mais amplo',   palavras: 20 },
  dificil: { desc: 'Desafio para especialistas', palavras: 20 },
}

export default function Menu({ onIniciar }) {
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.rope}>🪢</div>
        <h1 className={styles.title}>Jogo da Forca</h1>
        <p className={styles.subtitle}>Escolha o nível de dificuldade</p>
      </header>

      <div className={styles.grid}>
        {NIVEIS.map((nivel, i) => {
          const cfg = CONFIG[nivel]
          const info = INFO[nivel]
          return (
            <button
              key={nivel}
              className={`${styles.card} ${styles[nivel]}`}
              onClick={() => onIniciar(nivel)}
              style={{ animationDelay: `${i * 0.08}s` }}
            >
              <span className={styles.emoji}>{cfg.emoji}</span>
              <div className={styles.cardBody}>
                <strong className={styles.cardTitle}>{cfg.label}</strong>
                <span className={styles.cardDesc}>{info.desc}</span>
              </div>
              <div className={styles.cardMeta}>
                <span className={styles.tentativas}>{cfg.tentativas}</span>
                <span className={styles.tentativasLabel}>tentativas</span>
              </div>
            </button>
          )
        })}
      </div>

      <footer className={styles.footer}>
        <p>Use o teclado ou clique nas letras para jogar</p>
      </footer>
    </div>
  )
}
