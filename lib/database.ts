import { Pool } from "pg"

const pool = new Pool({
  connectionString: process.env.POSTGRES_URL,
  ssl: process.env.NODE_ENV === "production" ? { rejectUnauthorized: false } : false,
})

export type Student = {
  id: string
  name: string
  school: string
}

export type School = {
  name: string
  has_been_selected: boolean
}

export async function getStudents(): Promise<Student[]> {
  const client = await pool.connect()
  try {
    const result = await client.query("SELECT id, name, school FROM students")
    return result.rows
  } finally {
    client.release()
  }
}

export async function getSchools(): Promise<School[]> {
  const client = await pool.connect()
  try {
    const result = await client.query("SELECT name, has_been_selected FROM schools")
    return result.rows
  } finally {
    client.release()
  }
}

export async function updateSchoolSelection(schoolName: string): Promise<void> {
  const client = await pool.connect()
  try {
    await client.query("UPDATE schools SET has_been_selected = true WHERE name = $1", [schoolName])
  } finally {
    client.release()
  }
}

export async function resetAllSchools(): Promise<void> {
  const client = await pool.connect()
  try {
    await client.query("UPDATE schools SET has_been_selected = false")
  } finally {
    client.release()
  }
}
