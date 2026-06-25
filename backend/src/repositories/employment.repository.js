import pool from '../config/db.js'

function mapEmployment(row) {
  return {
    id: row.id,
    jobTitle: row.job_title,
    employer: row.employer,
    startDate: row.start_date,
    endDate: row.end_date,
    city: row.city,
    description: row.description,
  }
}

export async function findByProfile(profileCode) {
  const { rows } = await pool.query(
    `SELECT * FROM employments WHERE profile_code = $1 ORDER BY id`,
    [profileCode],
  )
  return rows.map(mapEmployment)
}

export async function createEmployment(profileCode, data) {
  const { rows } = await pool.query(
    `INSERT INTO employments (
      profile_code, job_title, employer, start_date, end_date, city, description
    ) VALUES ($1,$2,$3,$4,$5,$6,$7) RETURNING id`,
    [
      profileCode,
      data.jobTitle,
      data.employer,
      data.startDate,
      data.endDate,
      data.city,
      data.description,
    ],
  )
  return rows[0].id
}

export async function deleteEmployment(profileCode, id) {
  const { rowCount } = await pool.query(
    'DELETE FROM employments WHERE profile_code = $1 AND id = $2',
    [profileCode, id],
  )
  return rowCount > 0
}
