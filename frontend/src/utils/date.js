export function formatDisplayDate(value) {
  if (!value) return ''
  const cleaned = value.replace(/\s/g, '')
  if (cleaned.includes('/')) {
    const [month, year] = cleaned.split('/')
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
    const monthLabel = months[Number(month) - 1] || month
    return `${monthLabel} ${year}`
  }
  const parts = value.split('-')
  if (parts.length === 3) {
    const [, month, year] = parts
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
    const monthLabel = months[Number(month) - 1] || month
    return `${monthLabel} ${year}`
  }
  return value
}

export function formatDateRange(start, end) {
  const startLabel = formatDisplayDate(start)
  const endLabel = formatDisplayDate(end)
  if (!startLabel && !endLabel) return ''
  if (!endLabel) return startLabel
  if (!startLabel) return endLabel
  return `${startLabel} - ${endLabel}`
}

export function mmYyyyToApi(value) {
  if (!value) return ''
  const cleaned = value.replace(/\s/g, '')
  const [month, year] = cleaned.split('/')
  if (!month || !year) return value
  return `01-${month.padStart(2, '0')}-${year}`
}

export function apiToMmYyyy(value) {
  if (!value) return ''
  const parts = value.split('-')
  if (parts.length !== 3) return value
  return `${parts[1]}/${parts[2]}`
}
