"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { CourseCard } from "@/components/course-card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { courses } from "@/lib/data"
import { ArrowLeft, Search } from "lucide-react"
import Link from "next/link"

export default function CoursesPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [levelFilter, setLevelFilter] = useState("all")
  const [sortBy, setSortBy] = useState("name")

  const filteredCourses = courses
    .filter((course) => {
      const matchesSearch =
        course.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.description.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesLevel = levelFilter === "all" || course.level === levelFilter
      return matchesSearch && matchesLevel
    })
    .sort((a, b) => {
      if (sortBy === "name") return a.name.localeCompare(b.name)
      if (sortBy === "students") return b.students - a.students
      if (sortBy === "duration") return a.duration.localeCompare(b.duration)
      return 0
    })

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <section className="py-16">
        <div className="container mx-auto px-4 lg:px-8">
          <Button asChild variant="ghost" className="mb-6">
            <Link href="/">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Orqaga
            </Link>
          </Button>

          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-4 text-balance">Barcha Kurslar</h1>
            <p className="text-xl text-muted-foreground text-pretty">
              Professional IT mutaxassisi bo'lish uchun kurslarimizdan birini tanlang
            </p>
          </div>

          <div className="mb-8 space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                placeholder="Kurs nomi yoki tavsifini qidiring..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 h-12 text-lg"
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <Select value={levelFilter} onValueChange={setLevelFilter}>
                  <SelectTrigger className="h-12">
                    <SelectValue placeholder="Daraja bo'yicha filter" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Barcha darajalar</SelectItem>
                    <SelectItem value="Boshlang'ich">Boshlang'ich</SelectItem>
                    <SelectItem value="O'rta">O'rta</SelectItem>
                    <SelectItem value="Ilg'or">Ilg'or</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex-1">
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="h-12">
                    <SelectValue placeholder="Saralash" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="name">Nomi bo'yicha</SelectItem>
                    <SelectItem value="students">Talabalar soni</SelectItem>
                    <SelectItem value="duration">Davomiyligi</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="text-center text-muted-foreground">{filteredCourses.length} ta kurs topildi</div>
          </div>

          {filteredCourses.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCourses.map((course) => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-xl text-muted-foreground">Hech qanday kurs topilmadi</p>
              <Button
                variant="outline"
                className="mt-4 bg-transparent"
                onClick={() => {
                  setSearchQuery("")
                  setLevelFilter("all")
                }}
              >
                Filterni tozalash
              </Button>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
