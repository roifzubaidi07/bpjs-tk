import pool from '../config/db.js'
import { photoUrlFor } from '../utils/photo.js'

export async function upsertPhoto(profileCode, filePath) {
  await pool.query(
    `INSERT INTO photos (profile_code, file_path, updated_at)
     VALUES ($1, $2, NOW())
     ON CONFLICT (profile_code)
     DO UPDATE SET file_path = $2, updated_at = NOW()`,
    [profileCode, filePath],
  )
  return photoUrlFor(profileCode)
}

export async function getPhotoPath(profileCode) {
  const { rows } = await pool.query(
    'SELECT file_path FROM photos WHERE profile_code = $1',
    [profileCode],
  )
  return rows[0]?.file_path || null
}

export async function deletePhoto(profileCode) {
  const { rowCount } = await pool.query(
    'DELETE FROM photos WHERE profile_code = $1',
    [profileCode],
  )
  return rowCount > 0
}
