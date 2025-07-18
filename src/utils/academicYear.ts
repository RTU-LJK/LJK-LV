export function getAcademicYear(): string {
  const today = new Date()
  const year = today.getFullYear()
  const month = today.getMonth() + 1 // JS: 0 = Jan, 11 = Dec

  const startYear = month >= 7 ? year : year - 1
  const endYear   = startYear + 1


  return `${startYear}.\/${endYear}.`
}
