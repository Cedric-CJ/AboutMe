export function cedricAge(date) {
  const beforeBirthday = date.getMonth() < 3 || (date.getMonth() === 3 && date.getDate() < 2)
  return date.getFullYear() - 2003 - Number(beforeBirthday)
}
