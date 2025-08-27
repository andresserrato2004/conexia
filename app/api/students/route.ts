import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function GET() {
  try {
    const [students, schools] = await Promise.all([prisma.student.findMany(), prisma.school.findMany()])

    return NextResponse.json({ students, schools })
  } catch (error) {
    console.error("Error fetching data:", error)
    return NextResponse.json({ error: "Error al conectar con la base de datos" }, { status: 500 })
  }
}
