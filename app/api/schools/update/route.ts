import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function POST(request: Request) {
  try {
    const { schoolName } = await request.json()

    if (!schoolName) {
      return NextResponse.json({ error: "School name is required" }, { status: 400 })
    }

    await prisma.school.update({
      where: { name: schoolName },
      data: { has_been_selected: true },
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error updating school:", error)
    return NextResponse.json({ error: "Error al actualizar el colegio" }, { status: 500 })
  }
}
