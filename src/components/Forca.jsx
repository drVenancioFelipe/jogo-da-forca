import React from 'react'

const PARTES = [
  // cabeça
  <circle key="head" cx="110" cy="52" r="16" stroke="var(--red)" strokeWidth="2.5" fill="none"
    strokeDasharray="110" strokeDashoffset="110"
    style={{ animation: 'drawIn 0.4s ease forwards' }} />,
  // corpo
  <line key="body" x1="110" y1="68" x2="110" y2="115" stroke="var(--red)" strokeWidth="2.5" strokeLinecap="round"
    strokeDasharray="60" strokeDashoffset="60"
    style={{ animation: 'drawIn 0.4s ease forwards' }} />,
  // braço esquerdo
  <line key="arm-l" x1="110" y1="82" x2="86" y2="102" stroke="var(--red)" strokeWidth="2.5" strokeLinecap="round"
    strokeDasharray="40" strokeDashoffset="40"
    style={{ animation: 'drawIn 0.4s ease forwards' }} />,
  // braço direito
  <line key="arm-r" x1="110" y1="82" x2="134" y2="102" stroke="var(--red)" strokeWidth="2.5" strokeLinecap="round"
    strokeDasharray="40" strokeDashoffset="40"
    style={{ animation: 'drawIn 0.4s ease forwards' }} />,
  // perna esquerda
  <line key="leg-l" x1="110" y1="115" x2="86" y2="144" stroke="var(--red)" strokeWidth="2.5" strokeLinecap="round"
    strokeDasharray="44" strokeDashoffset="44"
    style={{ animation: 'drawIn 0.4s ease forwards' }} />,
  // perna direita
  <line key="leg-r" x1="110" y1="115" x2="134" y2="144" stroke="var(--red)" strokeWidth="2.5" strokeLinecap="round"
    strokeDasharray="44" strokeDashoffset="44"
    style={{ animation: 'drawIn 0.4s ease forwards' }} />,
  // olhos X (morte)
  <g key="eyes">
    <line x1="103" y1="47" x2="108" y2="52" stroke="var(--red)" strokeWidth="2" strokeLinecap="round"
      strokeDasharray="10" strokeDashoffset="10"
      style={{ animation: 'drawIn 0.3s ease forwards' }} />
    <line x1="108" y1="47" x2="103" y2="52" stroke="var(--red)" strokeWidth="2" strokeLinecap="round"
      strokeDasharray="10" strokeDashoffset="10"
      style={{ animation: 'drawIn 0.3s ease forwards' }} />
    <line x1="112" y1="47" x2="117" y2="52" stroke="var(--red)" strokeWidth="2" strokeLinecap="round"
      strokeDasharray="10" strokeDashoffset="10"
      style={{ animation: 'drawIn 0.3s ease forwards' }} />
    <line x1="117" y1="47" x2="112" y2="52" stroke="var(--red)" strokeWidth="2" strokeLinecap="round"
      strokeDasharray="10" strokeDashoffset="10"
      style={{ animation: 'drawIn 0.3s ease forwards' }} />
  </g>,
]

// Distribui as partes do boneco conforme o nº máximo de erros
function getPartesVisiveis(erros, maxErros) {
  if (erros === 0) return []
  // mapeia os erros para até 7 estágios (sem os olhos X)
  const etapas = PARTES.slice(0, 6)
  const porEtapa = maxErros / etapas.length
  const qtd = Math.min(Math.ceil(erros / porEtapa), etapas.length)

  const partes = PARTES.slice(0, qtd)
  // olhos X apenas ao morrer
  if (erros >= maxErros) partes.push(PARTES[6])
  return partes
}

export default function Forca({ erros, maxErros }) {
  const partes = getPartesVisiveis(erros, maxErros)

  return (
    <svg
      viewBox="0 0 200 180"
      width="100%"
      style={{ maxWidth: 240, display: 'block', margin: '0 auto' }}
      aria-label={`Forca: ${erros} de ${maxErros} erros`}
    >
      {/* Estrutura da forca */}
      <line x1="20" y1="170" x2="180" y2="170" stroke="var(--border-bright)" strokeWidth="3" strokeLinecap="round" />
      <line x1="60" y1="170" x2="60" y2="14"  stroke="var(--border-bright)" strokeWidth="3" strokeLinecap="round" />
      <line x1="60" y1="14"  x2="112" y2="14"  stroke="var(--border-bright)" strokeWidth="3" strokeLinecap="round" />
      <line x1="110" y1="14"  x2="110" y2="36"  stroke="var(--border-bright)" strokeWidth="3" strokeLinecap="round" />

      {/* Boneco progressivo */}
      {partes}
    </svg>
  )
}
