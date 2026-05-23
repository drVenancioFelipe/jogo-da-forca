import React from 'react'
import styles from './PalavraDisplay.module.css'

export default function PalavraDisplay({ palavra, acertadas, status }) {
  const letras = palavra.split('')

  return (
    <div className={styles.row} aria-label={`Palavra: ${palavra.length} letras`}>
      {letras.map((letra, i) => {
        if (letra === ' ') return <div key={i} className={styles.space} />

        const revelada = acertadas.has(letra)
        const errada   = status === 'derrota' && !revelada

        return (
          <div key={i} className={styles.slot}>
            <span
              className={[
                styles.letra,
                revelada ? styles.acertada : '',
                errada   ? styles.errada   : '',
                revelada ? 'anim-pop'       : '',
              ].join(' ')}
            >
              {revelada || status === 'derrota' ? letra : ''}
            </span>
            <span className={styles.linha} />
          </div>
        )
      })}
    </div>
  )
}
