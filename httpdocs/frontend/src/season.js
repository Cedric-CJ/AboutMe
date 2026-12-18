// Gregorian Easter (Meeus/Jones/Butcher). Compare calendar dates across DST changes.
export function easterSunday(year) {
  const a = year % 19
  const b = Math.floor(year / 100)
  const c = year % 100
  const f = Math.floor((b + 8) / 25)
  const g = Math.floor((b - f + 1) / 3)
  const h = (19 * a + b - Math.floor(b / 4) - g + 15) % 30
  const l = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - h - c % 4) % 7
  const m = Math.floor((a + 11 * h + 22 * l) / 451)
  const offset = h + l - 7 * m + 114
  return Date.UTC(year, Math.floor(offset / 31) - 1, offset % 31 + 1)
}

export function seasonFor(date) {
  // Monday after Totensonntag (six days before the first Advent Sunday) through 6 January.
  const november27 = new Date(date.getFullYear(), 10, 27)
  const start = new Date(date.getFullYear(), 10, 21 + (7 - november27.getDay()) % 7)
  if (date >= start || (date.getMonth() === 0 && date.getDate() <= 6)) return 'winter'
  if (date.getMonth() === 9 && date.getDate() >= 25) return 'halloween'
  const year = date.getFullYear()
  const day = Date.UTC(year, date.getMonth(), date.getDate())
  const distance = (day - easterSunday(year)) / 86400000
  return distance >= -2 && distance <= 1 ? 'easter' : ''
}
