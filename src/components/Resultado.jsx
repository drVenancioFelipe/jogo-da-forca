import React from 'react'
import styles from './Resultado.module.css'

export default function Resultado({ status, palavra, nivel, onJogarNovamente, onMenu }) {
  const ganhou = status === 'vitoria'

  return (
    <div className={`${styles.overlay} anim-fade`}>
      <div className={`${styles.card} anim-pop`}>
        <div className={styles.icon}>{ganhou ? '🎉' : '💀'}</div>
        <h2 className={`${styles.titulo} ${ganhou ? styles.verde : styles.vermelho}`}>
          {ganhou ? 'Parabéns!' : 'Que pena...'}
        </h2>
        <p className={styles.subtitulo}>
          {ganhou ? 'Você acertou a palavra:' : 'A palavra era:'}
        </p>
        <p className={styles.palavra}>{palavra}</p>
        <div className={styles.botoes}>
          <button className={styles.btnPrimario} onClick={onJogarNovamente}>
            Jogar novamente
          </button>
          <button className={styles.btnSecundario} onClick={onMenu}>
            Menu principal
          </button>
        </div>
      </div>
    </div>
  )
}
