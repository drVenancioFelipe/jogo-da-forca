import React from 'react'
import styles from './Teclado.module.css'

const LETRAS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')

export default function Teclado({ acertadas, erradas, onChutar, desabilitado }) {
  return (
    <div className={styles.grid} role="group" aria-label="Teclado">
      {LETRAS.map((letra) => {
        const certa = acertadas.has(letra)
        const errada = erradas.has(letra)
        const usada = certa || errada

        return (
          <button
            key={letra}
            className={[
              styles.tecla,
              certa  ? styles.certa  : '',
              errada ? styles.errada : '',
            ].join(' ')}
            onClick={() => onChutar(letra)}
            disabled={usada || desabilitado}
            aria-label={`Letra ${letra}`}
            aria-pressed={usada}
          >
            {letra}
          </button>
        )
      })}
    </div>
  )
}
