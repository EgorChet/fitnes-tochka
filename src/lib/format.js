const NB = '\u00a0'
/** 29600 → «29 600» с неразрывным пробелом: цена не рвётся между строками. */
export const num = (n) => Math.round(n).toLocaleString('ru-RU').replace(/\s/g, NB)
export const rub = (n) => `${num(n)}${NB}₽`
/** plural(2, ['занятие', 'занятия', 'занятий']) → «2 занятия» */
export const plural = (n, [one, few, many]) => {
  const a = n % 10
  const b = n % 100
  return `${n}${NB}${a === 1 && b !== 11 ? one : a >= 2 && a <= 4 && (b < 12 || b > 14) ? few : many}`
}
