"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { GroupCard } from "@/components/group-card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { getCourseById, getGroupsByCourseId } from "@/lib/data"
import { ArrowLeft, Search } from "lucide-react"
import Link from "next/link"
import { notFound } from "next/navigation"

export default function CourseGroupsPage({ params }: { params: { id: string } }) {
  const courseId = Number.parseInt(params.id)
  const course = getCourseById(courseId)
  const groups = getGroupsByCourseId(courseId)

  const [searchQuery, setSearchQuery] = useState("")

  if (!course) {
    notFound()
  }

  const filteredGroups = groups.filter((group) => {
    return (
      group.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      group.teacher.toLowerCase().includes(searchQuery.toLowerCase())
    )
  })

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <section className="py-16">
        <div className="container mx-auto px-4 lg:px-8">
          <Button asChild variant="ghost" className="mb-6">
            <Link href="/courses">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Orqaga
            </Link>
          </Button>

          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-4 text-balance">{course.name}</h1>
            <p className="text-xl text-muted-foreground text-pretty">{course.description}</p>
          </div>

          <div className="mb-8">
            <div className="relative max-w-2xl mx-auto">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                placeholder="Guruh nomi yoki o'qituvchi ismini qidiring..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 h-12 text-lg"
              />
            </div>
            <div className="text-center text-muted-foreground mt-4">{filteredGroups.length} ta guruh topildi</div>
          </div>

          {filteredGroups.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredGroups.map((group) => (
                <GroupCard key={group.id} group={group} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-xl text-muted-foreground">Hech qanday guruh topilmadi</p>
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
