"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { StudentCard } from "@/components/student-card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { getGroupById, getStudentsByGroupId, getCourseById } from "@/lib/data"
import { ArrowLeft, Search } from "lucide-react"
import Link from "next/link"
import { notFound } from "next/navigation"

export default function GroupStudentsPage({ params }: { params: { id: string } }) {
  const groupId = Number.parseInt(params.id)
  const group = getGroupById(groupId)
  const students = getStudentsByGroupId(groupId)

  const [searchQuery, setSearchQuery] = useState("")
  const [sortBy, setSortBy] = useState("name")

  if (!group) {
    notFound()
  }

  const course = getCourseById(group.courseId)

  const filteredStudents = students
    .filter((student) => {
      return (
        student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        student.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        student.email.toLowerCase().includes(searchQuery.toLowerCase())
      )
    })
    .sort((a, b) => {
      if (sortBy === "name") return a.name.localeCompare(b.name)
      if (sortBy === "id") return a.id.localeCompare(b.id)
      if (sortBy === "month") return b.currentMonth - a.currentMonth
      return 0
    })

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <section className="py-16">
        <div className="container mx-auto px-4 lg:px-8">
          <Button asChild variant="ghost" className="mb-6">
            <Link href={`/courses/${group.courseId}`}>
              <ArrowLeft className="mr-2 h-4 w-4" />
              Orqaga
            </Link>
          </Button>

          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-4 text-balance">{group.name}</h1>
            <p className="text-xl text-muted-foreground text-pretty">
              {course?.name} - {group.teacher}
            </p>
          </div>

          <div className="mb-8 space-y-4">
            <div className="relative max-w-2xl mx-auto">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                placeholder="Talaba ismi, ID yoki emailini qidiring..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 h-12 text-lg"
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-4 max-w-2xl mx-auto">
              <div className="flex-1">
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="h-12">
                    <SelectValue placeholder="Saralash" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="name">Ism bo'yicha</SelectItem>
                    <SelectItem value="id">ID bo'yicha</SelectItem>
                    <SelectItem value="month">Progress bo'yicha</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="text-center text-muted-foreground">{filteredStudents.length} ta talaba topildi</div>
          </div>

          {filteredStudents.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredStudents.map((student) => (
                <StudentCard key={student.id} student={student} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-xl text-muted-foreground">Hech qanday talaba topilmadi</p>
              <Button variant="outline" className="mt-4 bg-transparent" onClick={() => setSearchQuery("")}>
                Qidiruvni tozalash
              </Button>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
