import pool from '../config/db.js'

export async function generateUniqueProfileCode() {
  for (let i = 0; i < 20; i++) {
    const code = Math.floor(10000000 + Math.random() * 90000000)
    const { rows } = await pool.query(
      'SELECT 1 FROM profiles WHERE profile_code = $1',
      [code],
    )
    if (rows.length === 0) return code
  }
  throw new Error('Unable to generate unique profile code')
}

export function parseProfileCode(value) {
  const code = Number(value)
  if (!Number.isInteger(code) || code < 10000000 || code > 99999999) {
    return null
  }
  return code
}
