import pool from '../config/db.js'
import { photoUrlFor } from '../utils/photo.js'

function mapProfile(row, photoPath) {
  if (!row) return null
  return {
    profileCode: Number(row.profile_code),
    wantedJobTitle: row.wanted_job_title,
    firstName: row.first_name,
    lastName: row.last_name,
    email: row.email,
    phone: row.phone,
    country: row.country,
    city: row.city,
    address: row.address,
    postalCode: row.postal_code,
    drivingLicense: row.driving_license,
    nationality: row.nationality,
    placeOfBirth: row.place_of_birth,
    dateOfBirth: row.date_of_birth,
    photoUrl: photoPath ? photoUrlFor(row.profile_code) : null,
  }
}

export async function findProfile(profileCode) {
  const { rows } = await pool.query(
    `SELECT p.*, ph.file_path
     FROM profiles p
     LEFT JOIN photos ph ON ph.profile_code = p.profile_code
     WHERE p.profile_code = $1`,
    [profileCode],
  )
  const row = rows[0]
  return mapProfile(row, row?.file_path)
}

export async function createProfile(profileCode, data) {
  await pool.query(
    `INSERT INTO profiles (
      profile_code, wanted_job_title, first_name, last_name, email, phone,
      country, city, address, postal_code, driving_license, nationality,
      place_of_birth, date_of_birth
    ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14)`,
    [
      profileCode,
      data.wantedJobTitle,
      data.firstName,
      data.lastName,
      data.email,
      data.phone,
      data.country,
      data.city,
      data.address,
      data.postalCode,
      data.drivingLicense,
      data.nationality,
      data.placeOfBirth,
      data.dateOfBirth,
    ],
  )
  return profileCode
}

export async function updateProfile(profileCode, data) {
  const { rowCount } = await pool.query(
    `UPDATE profiles SET
      wanted_job_title = $2, first_name = $3, last_name = $4, email = $5,
      phone = $6, country = $7, city = $8, address = $9, postal_code = $10,
      driving_license = $11, nationality = $12, place_of_birth = $13,
      date_of_birth = $14, updated_at = NOW()
    WHERE profile_code = $1`,
    [
      profileCode,
      data.wantedJobTitle,
      data.firstName,
      data.lastName,
      data.email,
      data.phone,
      data.country,
      data.city,
      data.address,
      data.postalCode,
      data.drivingLicense,
      data.nationality,
      data.placeOfBirth,
      data.dateOfBirth,
    ],
  )
  return rowCount > 0
}

export async function profileExists(profileCode) {
  const { rows } = await pool.query(
    'SELECT 1 FROM profiles WHERE profile_code = $1',
    [profileCode],
  )
  return rows.length > 0
}

export async function getWorkingExperience(profileCode) {
  const { rows } = await pool.query(
    'SELECT working_experience FROM profiles WHERE profile_code = $1',
    [profileCode],
  )
  return rows[0]?.working_experience || ''
}

export async function updateWorkingExperience(profileCode, workingExperience) {
  const { rowCount } = await pool.query(
    `UPDATE profiles SET working_experience = $2, updated_at = NOW()
     WHERE profile_code = $1`,
    [profileCode, workingExperience],
  )
  return rowCount > 0
}
