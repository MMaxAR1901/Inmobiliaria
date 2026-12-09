export const HORARIOS = ['10:00', '11:00', '12:30', '14:00', '16:00', '17:30']
/** Vendrá del calendario del backend. */
export const OCUPADOS = ['12:30', '16:00']

/** Próximos `cantidad` días hábiles (lunes–sábado) a partir de mañana. */
export function proximosDias(cantidad = 5) {
  const dias: Date[] = []
  const d = new Date()
  while (dias.length < cantidad) {
    d.setDate(d.getDate() + 1)
    if (d.getDay() === 0) continue
    dias.push(new Date(d))
  }
  return dias
}

export function fechaLarga(d: Date) {
  return d.toLocaleDateString('es-MX', { weekday: 'long', day: 'numeric', month: 'long' })
}
