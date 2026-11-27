// ============================================================================
// ATIVIDADE DE LÓGICA DE PROGRAMAÇÃO - OPERADORES LÓGICOS
// ============================================================================
// Instruções: Complete as 4 funções abaixo retornando true (acesa) ou false (apagada).
// Use os operadores lógicos do JavaScript:
//   &&  -> AND (E)
//   ||  -> OR  (OU)
//   !   -> NOT (NÃO)
// ============================================================================

/**
 * 1. PORTA AND (E)
 * A lâmpada deve acender APENAS se a chaveA E a chaveB estiverem ligadas (true).
 */
function verificarAnd(chaveA, chaveB) {
  // Escreva seu código abaixo:
  return false;
}

/**
 * 2. PORTA OR (OU)
 * A lâmpada deve acender se a chaveA OU a chaveB estiverem ligadas (true).
 */
function verificarOr(chaveA, chaveB) {
  // Escreva seu código abaixo:
  return false;
}

/**
 * 3. PORTA NOT (NÃO / INVERSOR)
 * A lâmpada deve fazer o OPOSTO da chaveA.
 * Se chaveA for true, retorna false. Se chaveA for false, retorna true.
 */
function verificarNot(chaveA) {
  // Escreva seu código abaixo:
  return false;
}

/**
 * 4. DESAFIO EXTRA (EXPRESSÃO COMPOSTA)
 * A lâmpada deve acender se (chaveA OU chaveB estiverem ligadas) E (chaveC NÃO estiver ligada).
 */
function verificarDesafio(chaveA, chaveB, chaveC) {
  // Escreva seu código abaixo:
  return false;
}



// ============================================================================
// NÃO ALTERE O CÓDIGO ABAIXO (Controle da Interface / DOM)
// ============================================================================
function atualizarCircuito() {
  const modo = document.getElementById('modo').value;
  const chaveA = document.getElementById('chaveA').checked;
  const chaveB = document.getElementById('chaveB').checked;
  const chaveC = document.getElementById('chaveC').checked;

  // Atualiza textos dos estados booleanos na tela
  document.getElementById('estadoA').textContent = chaveA;
  document.getElementById('estadoB').textContent = chaveB;
  document.getElementById('estadoC').textContent = chaveC;

  // Controla visibilidade das chaves conforme o modo
  const cardB = document.getElementById('cardB');
  const cardC = document.getElementById('cardC');

  cardB.classList.toggle('oculto', modo === 'NOT');
  cardC.classList.toggle('oculto', modo !== 'DESAFIO');

  // Chama a função correspondente desenvolvida pelo aluno
  let lampadaDeveAcender = false;

  if (modo === 'AND') {
    lampadaDeveAcender = verificarAnd(chaveA, chaveB);
  } else if (modo === 'OR') {
    lampadaDeveAcender = verificarOr(chaveA, chaveB);
  } else if (modo === 'NOT') {
    lampadaDeveAcender = verificarNot(chaveA);
  } else if (modo === 'DESAFIO') {
    lampadaDeveAcender = verificarDesafio(chaveA, chaveB, chaveC);
  }

  // Atualiza o visual da lâmpada
  const lampadaEl = document.getElementById('lampada');
  const statusTexto = document.getElementById('status-texto');

  if (lampadaDeveAcender) {
    lampadaEl.classList.remove('apagada');
    lampadaEl.classList.add('acesa');
    statusTexto.textContent = 'Status: ACESA 💡';
  } else {
    lampadaEl.classList.remove('acesa');
    lampadaEl.classList.add('apagada');
    statusTexto.textContent = 'Status: APAGADA';
  }
}

// Inicializa o estado ao carregar a página
atualizarCircuito();
