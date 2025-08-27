import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function POST() {
  try {
    await prisma.school.updateMany({
      data: { has_been_selected: false },
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error resetting schools:", error)
    return NextResponse.json({ error: "Error al reiniciar los colegios" }, { status: 500 })
  }
}
