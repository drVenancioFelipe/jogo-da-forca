import React from 'react'
import Menu from './components/Menu'
import Jogo from './components/Jogo'
import { useGame } from './hooks/useGame'

export default function App() {
  const {
    palavra, dica, nivel,
    acertadas, erradas,
    erros, maxErros, vidasRestantes,
    status, animShake,
    iniciarJogo, voltarMenu, chutar,
  } = useGame()

  if (status === 'menu') {
    return <Menu onIniciar={iniciarJogo} />
  }

  return (
    <Jogo
      palavra={palavra}
      dica={dica}
      nivel={nivel}
      acertadas={acertadas}
      erradas={erradas}
      erros={erros}
      maxErros={maxErros}
      vidasRestantes={vidasRestantes}
      status={status}
      animShake={animShake}
      onChutar={chutar}
      onJogarNovamente={() => iniciarJogo(nivel)}
      onMenu={voltarMenu}
    />
  )
}
