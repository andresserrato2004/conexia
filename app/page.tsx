"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Sparkles, Trophy } from "lucide-react"

type Student = {
  id: string
  name: string
  school: string
}

type School = {
  name: string
  has_been_selected: boolean
}

export default function StudentSelector() {
  const [students, setStudents] = useState<Student[]>([])
  const [schools, setSchools] = useState<School[]>([])
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null)
  const [isSelecting, setIsSelecting] = useState(false)
  const [showResult, setShowResult] = useState(false)
  const [rouletteStudent, setRouletteStudent] = useState<Student | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const loadDataFromDatabase = async () => {
    try {
      setIsLoading(true)
      setError(null)

      const response = await fetch("/api/students")

      if (!response.ok) {
        throw new Error("Error al cargar datos")
      }

      const data = await response.json()

      if (data.error) {
        throw new Error(data.error)
      }

      setStudents(data.students)
      setSchools(
        data.schools.map((school: any) => ({
          name: school.name,
          hasBeenSelected: school.has_been_selected,
        })),
      )
    } catch (error) {
      console.error("Error cargando datos:", error)
      setError("Error al conectar con la base de datos. Verifica que las tablas existan.")
    } finally {
      setIsLoading(false)
    }
  }

  const updateSchoolInDatabase = async (schoolName: string) => {
    try {
      const response = await fetch("/api/schools/update", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ schoolName }),
      })

      if (!response.ok) {
        throw new Error("Error al actualizar colegio")
      }
    } catch (error) {
      console.error("Error actualizando colegio:", error)
    }
  }

  const resetSchoolsInDatabase = async () => {
    try {
      const response = await fetch("/api/schools/reset", {
        method: "POST",
      })

      if (!response.ok) {
        throw new Error("Error al reiniciar colegios")
      }
    } catch (error) {
      console.error("Error reiniciando colegios:", error)
    }
  }

  useEffect(() => {
    loadDataFromDatabase()
  }, [])

  const availableStudents = students.filter(
    (student) => schools.find((school) => school.name === student.school && school.hasBeenSelected === false)
  )

  const selectRandomStudent = async () => {
    if (availableStudents.length === 0) {
      alert("¡Ya no hay más colegios disponibles!")
      return
    }

    console.log("Available students:", availableStudents);
    console.log("Available schools:", schools);

    setIsSelecting(true)
    setShowResult(false)
    setSelectedStudent(null)

    let spinCount = 0
    const maxSpins = 25
    const finalStudent = availableStudents[Math.floor(Math.random() * availableStudents.length)]

    const spinRoulette = () => {
      const randomIndex = Math.floor(Math.random() * availableStudents.length)
      setRouletteStudent(availableStudents[randomIndex])

      spinCount++

      if (spinCount >= maxSpins) {
        setTimeout(() => {
          setRouletteStudent(finalStudent)

          setTimeout(async () => {
            setSelectedStudent(finalStudent)
            setRouletteStudent(null)

            await updateSchoolInDatabase(finalStudent.school)

            setSchools((prev) =>
              prev.map((school) =>
                school.name === finalStudent.school ? { ...school, hasBeenSelected: true } : school,
              ),
            )

            setIsSelecting(false)
            setShowResult(true)
          }, 1500)
        }, 200)
        return
      }

      const baseDelay = 50
      const maxDelay = 800
      const progress = spinCount / maxSpins
      const currentDelay = baseDelay + (maxDelay - baseDelay) * Math.pow(progress, 2)

      setTimeout(spinRoulette, currentDelay)
    }

    spinRoulette()
  }

  const resetSelection = async () => {
    await resetSchoolsInDatabase()
    await loadDataFromDatabase()
    setSelectedStudent(null)
    setShowResult(false)
    setRouletteStudent(null)
  }

  if (isLoading) {
    return (
      <div className="min-h-screen relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400 animate-pulse">
          <div
            className="absolute inset-0 bg-gradient-to-tl from-blue-600 via-green-500 to-yellow-400 opacity-70 animate-pulse"
            style={{ animationDelay: "1s" }}
          ></div>
        </div>

        <div className="relative z-10 flex flex-col items-center justify-center min-h-screen p-4">
          <div className="text-center">
            <div className="w-20 h-20 border-8 border-yellow-300 border-t-transparent rounded-full animate-spin mx-auto mb-6"></div>
            <h2 className="text-3xl font-bold text-white mb-4">Conectando con la base de datos...</h2>
            <p className="text-xl text-yellow-300">Cargando estudiantes y colegios</p>
          </div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-red-600 via-pink-500 to-orange-400"></div>

        <div className="relative z-10 flex flex-col items-center justify-center min-h-screen p-4">
          <Card className="bg-white/10 backdrop-blur-md border-white/20 p-8 max-w-2xl text-center">
            <div className="text-6xl mb-4">❌</div>
            <h2 className="text-3xl font-bold text-white mb-4">Error de Conexión</h2>
            <p className="text-xl text-yellow-300 mb-6">{error}</p>
            <Button
              onClick={loadDataFromDatabase}
              className="bg-gradient-to-r from-green-500 to-blue-600 hover:from-green-600 hover:to-blue-700 text-white font-bold px-8 py-4 rounded-xl"
            >
              🔄 Reintentar Conexión
            </Button>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400 animate-pulse">
        <div
          className="absolute inset-0 bg-gradient-to-tl from-blue-600 via-green-500 to-yellow-400 opacity-70 animate-pulse"
          style={{ animationDelay: "1s" }}
        ></div>
      </div>

      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-white rounded-full opacity-60 animate-bounce"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 2}s`,
              animationDuration: `${2 + Math.random() * 2}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen p-4">
        <div className="text-center mb-8">
          <h1 className="text-6xl md:text-8xl font-black text-white mb-4 animate-bounce drop-shadow-2xl">
            🎲 SORTEO 🎲
          </h1>
          <h2 className="text-2xl md:text-4xl font-bold text-yellow-300 animate-pulse drop-shadow-lg">
            ¡SELECCIÓN DE ESTUDIANTES!
          </h2>
        </div>

        <Card className="bg-white/10 backdrop-blur-md border-white/20 p-8 mb-8 min-h-[400px] flex flex-col items-center justify-center max-w-2xl">
          {!isSelecting && !showResult && (
            <div className="text-center">
              <Sparkles className="w-20 h-20 text-yellow-300 mx-auto mb-6 animate-spin" />
              <p className="text-3xl text-white font-bold mb-4">¡Presiona el botón para iniciar la ruleta!</p>
              <p className="text-lg text-yellow-300">🎯 ¿Quién será el afortunado? 🎯</p>
            </div>
          )}

          {isSelecting && (
            <div className="text-center">
              <div className="relative mb-8">
                <div className="w-40 h-40 border-8 border-yellow-300 border-t-transparent rounded-full animate-spin mx-auto mb-6"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div
                    className="w-32 h-32 border-4 border-pink-400 border-b-transparent rounded-full animate-spin"
                    style={{ animationDirection: "reverse", animationDuration: "0.8s" }}
                  ></div>
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <Trophy className="w-16 h-16 text-yellow-300 animate-pulse" />
                </div>
              </div>

              {rouletteStudent && (
                <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-6 rounded-2xl mb-6 shadow-2xl animate-pulse">
                  <p className="text-3xl font-black text-white mb-2">{rouletteStudent.name}</p>
                  <p className="text-xl text-yellow-100">{rouletteStudent.school}</p>
                </div>
              )}

              <p className="text-4xl text-white font-black animate-bounce mb-2">🎰 RULETA GIRANDO 🎰</p>
              <p className="text-2xl text-yellow-300 animate-pulse">¡La tensión está en el aire!</p>
              <div className="flex justify-center gap-2 mt-4">
                <div className="w-3 h-3 bg-white rounded-full animate-bounce" style={{ animationDelay: "0s" }}></div>
                <div className="w-3 h-3 bg-white rounded-full animate-bounce" style={{ animationDelay: "0.2s" }}></div>
                <div className="w-3 h-3 bg-white rounded-full animate-bounce" style={{ animationDelay: "0.4s" }}></div>
              </div>
            </div>
          )}

          {showResult && selectedStudent && (
            <div className="text-center">
              <div className="animate-bounce mb-6">
                <div className="text-6xl mb-4">🎊</div>
                <div className="bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 p-8 rounded-3xl shadow-2xl transform scale-105">
                  <Trophy className="w-20 h-20 text-white mx-auto mb-4 animate-pulse" />
                  <h3 className="text-5xl font-black text-white mb-4">🏆 ¡GANADOR! 🏆</h3>
                  <p className="text-4xl font-bold text-white mb-3">{selectedStudent.name}</p>
                  <p className="text-2xl text-yellow-100">📚 {selectedStudent.school}</p>
                </div>
                <div className="text-6xl mt-4">🎊</div>
              </div>
              <div className="text-3xl animate-pulse text-yellow-300">🎉 ¡FELICITACIONES! 🎉</div>
              <p className="text-xl text-white mt-2">¡El destino ha hablado!</p>
            </div>
          )}
        </Card>

        <div className="flex gap-4">
          <Button
            onClick={selectRandomStudent}
            disabled={isSelecting || availableStudents.length === 0}
            className="bg-gradient-to-r from-green-500 to-blue-600 hover:from-green-600 hover:to-blue-700 text-white font-black text-2xl px-10 py-6 rounded-2xl shadow-2xl transform hover:scale-105 transition-all duration-200"
          >
            {isSelecting ? "🎰 GIRANDO RULETA..." : "🚀 ¡GIRAR RULETA!"}
          </Button>

          <Button
            onClick={resetSelection}
            variant="outline"
            className="bg-white/20 backdrop-blur-sm border-white/30 text-white font-bold px-8 py-6 rounded-2xl hover:bg-white/30 transition-all duration-200"
          >
            🔄 Reiniciar
          </Button>
        </div>
      </div>
    </div>
  )
}
