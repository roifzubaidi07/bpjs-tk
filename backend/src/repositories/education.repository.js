import pool from '../config/db.js'

function mapEducation(row) {
  return {
    id: row.id,
    school: row.school,
    degree: row.degree,
    startDate: row.start_date,
    endDate: row.end_date,
    city: row.city,
    description: row.description,
  }
}

export async function findByProfile(profileCode) {
  const { rows } = await pool.query(
    `SELECT * FROM educations WHERE profile_code = $1 ORDER BY id`,
    [profileCode],
  )
  return rows.map(mapEducation)
}

export async function createEducation(profileCode, data) {
  const { rows } = await pool.query(
    `INSERT INTO educations (
      profile_code, school, degree, start_date, end_date, city, description
    ) VALUES ($1,$2,$3,$4,$5,$6,$7) RETURNING id`,
    [
      profileCode,
      data.school,
      data.degree,
      data.startDate,
      data.endDate,
      data.city,
      data.description,
    ],
  )
  return rows[0].id
}

export async function deleteEducation(profileCode, id) {
  const { rowCount } = await pool.query(
    'DELETE FROM educations WHERE profile_code = $1 AND id = $2',
    [profileCode, id],
  )
  return rowCount > 0
}
