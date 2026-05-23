import { useState, useCallback, useEffect } from 'react'
import { sortearPalavra, CONFIG } from '../data/palavras'

const estadoInicial = {
  palavra: '',
  dica: '',
  nivel: null,
  acertadas: new Set(),
  erradas: new Set(),
  status: 'menu', // 'menu' | 'jogando' | 'vitoria' | 'derrota'
  animShake: false,
}

export function useGame() {
  const [estado, setEstado] = useState(estadoInicial)

  const iniciarJogo = useCallback((nivel) => {
    const { palavra, dica } = sortearPalavra(nivel)
    setEstado({
      palavra,
      dica,
      nivel,
      acertadas: new Set(),
      erradas: new Set(),
      status: 'jogando',
      animShake: false,
    })
  }, [])

  const voltarMenu = useCallback(() => {
    setEstado(estadoInicial)
  }, [])

  const chutar = useCallback((letra) => {
    setEstado((prev) => {
      if (prev.status !== 'jogando') return prev
      if (prev.acertadas.has(letra) || prev.erradas.has(letra)) return prev

      const acertou = prev.palavra.includes(letra)
      const novasAcertadas = new Set(prev.acertadas)
      const novasErradas = new Set(prev.erradas)

      if (acertou) novasAcertadas.add(letra)
      else novasErradas.add(letra)

      const maxErros = CONFIG[prev.nivel].tentativas
      const todasAcertadas = prev.palavra.split('').every((l) => novasAcertadas.has(l))
      const perdeu = novasErradas.size >= maxErros

      return {
        ...prev,
        acertadas: novasAcertadas,
        erradas: novasErradas,
        animShake: !acertou,
        status: todasAcertadas ? 'vitoria' : perdeu ? 'derrota' : 'jogando',
      }
    })

    // reset shake animation flag
    setTimeout(() => {
      setEstado((prev) => ({ ...prev, animShake: false }))
    }, 500)
  }, [])

  // Teclado físico
  useEffect(() => {
    if (estado.status !== 'jogando') return
    const handler = (e) => {
      const k = e.key.toUpperCase()
      if (/^[A-Z]$/.test(k)) chutar(k)
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [estado.status, chutar])

  const erros = estado.erradas.size
  const maxErros = estado.nivel ? CONFIG[estado.nivel].tentativas : 0
  const vidasRestantes = maxErros - erros

  return {
    ...estado,
    erros,
    maxErros,
    vidasRestantes,
    iniciarJogo,
    voltarMenu,
    chutar,
  }
}
