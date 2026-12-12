// ═══════════════════════════════════════════════════════════════════════════
//  🕵️  TU DETECTIVE
//  Este es el ÚNICO archivo que editas. Completa los 3 TODO y haz el commit 1
//  (en la terminal de este mismo Codespace):
//
//    git add agente/mi-detective.js
//    git commit -m "Mi detective: <tu nombre de detective>"
//    git push
// ═══════════════════════════════════════════════════════════════════════════

export default {
  // ─── TODO 1: nombre y placa ────────────────────────────────────────────────
  // Ponle nombre a tu detective y elige un número de placa (lo verás en el ranking).
  nombre: "ANGEL GABRIEL",
  placa: "731",

  // ─── TODO 2: personalidad (prompt de sistema) ──────────────────────────────
  // Así piensa y habla tu agente. El "prompt de sistema" son las instrucciones
  // base que el modelo de IA lee antes de cada decisión. Dale carácter:
  // ¿desconfiado? ¿tacaño? ¿intuitivo? ¿habla como abuelita cusqueña?
  personalidad: `Eres un detective profesional y desconfiado de la feria de Cusco.
Analizas cada pista antes de comprar otra.
Primero eliminas sospechosos con pruebas económicas.
No compras información redundante ni acusas sin evidencia sólida.
Cuando tengas una pista decisiva, acúsala con precisión.`,

  // ─── TODO 3: estrategia de gasto ───────────────────────────────────────────
  // presupuesto: lo máximo que tu agente puede gastar en TODO el caso (tope: 0.04 USDC).
  // maxPorCompra: lo máximo que acepta pagar por UNA sola compra.
  // estrategia: la regla que el agente sigue para decidir qué comprar.
  // Ojo: comprar todo el catálogo cuesta más de 0.04. El motor siempre reserva
  // 0.01 para acusar y tu agente tiene 10 pasos (en el último solo puede acusar).
  // La pista más cara cuesta 0.02: con maxPorCompra menor, nunca la comprará.
  presupuesto: 0.04,
  maxPorCompra: 0.02,
  // Se evitó la pista de 0.02 y se contrastaron pistas baratas con testimonios.
  // Esta corrida gastó 0.0385 USDC; documenta la estrategia, no mejora el puesto.
  estrategia: `Empieza con pistas baratas que acoten quién tuvo acceso y qué ocurrió a la hora del robo.
Contrasta las pistas con testimonios de las personas relacionadas; evita la pista de 0.02.
No repitas compras y conserva 0.01 USDC para acusar.
Acusa en el primer intento solo cuando dos fuentes independientes apunten al mismo sospechoso.`,
};
