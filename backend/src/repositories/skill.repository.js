import pool from '../config/db.js'

function mapSkill(row) {
  return {
    id: row.id,
    skill: row.skill,
    level: row.level,
  }
}

export async function findByProfile(profileCode) {
  const { rows } = await pool.query(
    `SELECT * FROM skills WHERE profile_code = $1 ORDER BY id`,
    [profileCode],
  )
  return rows.map(mapSkill)
}

export async function createSkill(profileCode, data) {
  const { rows } = await pool.query(
    `INSERT INTO skills (profile_code, skill, level)
     VALUES ($1, $2, $3) RETURNING id`,
    [profileCode, data.skill, data.level],
  )
  return rows[0].id
}

export async function deleteSkill(profileCode, id) {
  const { rowCount } = await pool.query(
    'DELETE FROM skills WHERE profile_code = $1 AND id = $2',
    [profileCode, id],
  )
  return rowCount > 0
}
