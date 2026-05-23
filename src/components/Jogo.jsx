import React from 'react'
import Forca from './Forca'
import PalavraDisplay from './PalavraDisplay'
import Teclado from './Teclado'
import Resultado from './Resultado'
import styles from './Jogo.module.css'
import { CONFIG } from '../data/palavras'

export default function Jogo({
  palavra, dica, nivel,
  acertadas, erradas,
  erros, maxErros, vidasRestantes,
  status, animShake,
  onChutar, onJogarNovamente, onMenu,
}) {
  const cfg = CONFIG[nivel]
  const terminado = status === 'vitoria' || status === 'derrota'

  return (
    <div className={styles.container}>
      {/* Header */}
      <header className={styles.header}>
        <button className={styles.btnVoltar} onClick={onMenu} title="Voltar ao menu">
          ← Menu
        </button>
        <div className={`${styles.nivelBadge} ${styles[nivel]}`}>
          {cfg.emoji} {cfg.label}
        </div>
      </header>

      <main className={styles.main}>
        {/* Coluna esquerda: forca + vidas */}
        <section className={styles.esquerda}>
          <div className={`${styles.forcaWrap} ${animShake ? 'anim-shake' : ''}`}>
            <Forca erros={erros} maxErros={maxErros} />
          </div>

          <div className={styles.vidasRow}>
            {Array.from({ length: maxErros }).map((_, i) => (
              <span
                key={i}
                className={styles.vida}
                style={{ opacity: i < vidasRestantes ? 1 : 0.18 }}
              >
                ❤
              </span>
            ))}
          </div>

          {erradas.size > 0 && (
            <div className={styles.erradasWrap}>
              <span className={styles.erradasLabel}>Erradas</span>
              <div className={styles.erradasLetras}>
                {[...erradas].sort().map((l) => (
                  <span key={l} className={styles.letraErrada}>{l}</span>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* Coluna direita: dica + palavra + teclado */}
        <section className={styles.direita}>
          <div className={styles.dicaBox}>
            <span className={styles.dicaLabel}>💡 Dica</span>
            <span className={styles.dicaTexto}>{dica}</span>
          </div>

          <PalavraDisplay palavra={palavra} acertadas={acertadas} status={status} />

          <Teclado
            acertadas={acertadas}
            erradas={erradas}
            onChutar={onChutar}
            desabilitado={terminado}
          />
        </section>
      </main>

      {/* Modal de resultado */}
      {terminado && (
        <Resultado
          status={status}
          palavra={palavra}
          nivel={nivel}
          onJogarNovamente={onJogarNovamente}
          onMenu={onMenu}
        />
      )}
    </div>
  )
}
