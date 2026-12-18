// Inputs are strings so an empty cell can never silently become zero.
export const order = Object.freeze({ quantity: '6', price: '420,00', standard: 'EN 10217-7' })
export const examples = {
  extra: { ...order, quantity: '7' },
  unclear: { ...order, quantity: '7' },
  missing: { ...order, standard: '' },
  match: order
}

function parse(field, raw) {
  const value = raw.trim()
  if (!value) return null
  if (field === 'standard') return value.toUpperCase().replace(/\s+/g, ' ')
  if (field === 'quantity') return /^[1-9]\d{0,3}$/.test(value) ? Number(value) : null
  if (!/^\d{1,7}([.,]\d{1,2})?$/.test(value)) return null
  const [whole, fraction = ''] = value.split(/[.,]/)
  return Number(whole) * 100 + Number(fraction.padEnd(2, '0'))
}

export function inspect(confirmation, failedExtraction = false) {
  return Object.keys(order).map(field => {
    const unknown = failedExtraction && field !== 'standard'
    const raw = unknown ? '0' : confirmation[field]
    const value = parse(field, raw)
    let status = 'match'
    if (unknown) status = 'unknown'
    else if (!raw.trim()) status = 'missing'
    else if (value === null) status = 'invalid'
    else if (value !== parse(field, order[field])) status = 'different'
    return { field, raw, status }
  })
}
