'use client';

import React from 'react';

const BASE = 'CONHECIMENTO'.split('');
const REPETICOES = 40;

const buildLine = (offset: number) => {
  const total = BASE.length * REPETICOES;

  return Array.from({ length: total }, (_, i) =>
    BASE[(i + offset) % BASE.length]
  ).join('');
};

export default function Sigilos() {
  const sigilosEsquerda = buildLine(0);
  const sigilosDireita = buildLine(4);

  return (
    <div className="sigilos-container">
      {/* Sigilos Esquerda */}
      <div className="sigilos-left">
        <div className="sigilo-line">
          <span className="sigilo-line-inner">{sigilosEsquerda}</span>
          <span className="sigilo-line-inner">{sigilosEsquerda}</span>
        </div>
      </div>

      {/* Sigilos Direita */}
      <div className="sigilos-right">
        <div className="sigilo-line">
          <span className="sigilo-line-inner">{sigilosDireita}</span>
          <span className="sigilo-line-inner">{sigilosDireita}</span>
        </div>
      </div>
    </div>
  );
}
