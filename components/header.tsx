"use client"

import Link from "next/link"
import { Search, Menu, X } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { courses, groups, students } from "@/lib/data"

export function Header() {
  const [searchQuery, setSearchQuery] = useState("")
  const [searchResults, setSearchResults] = useState<any[]>([])
  const [showResults, setShowResults] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const router = useRouter()

  const handleSearch = (query: string) => {
    setSearchQuery(query)

    if (query.trim().length < 2) {
      setSearchResults([])
      setShowResults(false)
      return
    }

    const lowerQuery = query.toLowerCase()
    const results: any[] = []

    // Search courses
    courses.forEach((course) => {
      if (course.name.toLowerCase().includes(lowerQuery) || course.description.toLowerCase().includes(lowerQuery)) {
        results.push({ type: "course", data: course })
      }
    })

    // Search groups
    groups.forEach((group) => {
      if (group.name.toLowerCase().includes(lowerQuery) || group.teacher.toLowerCase().includes(lowerQuery)) {
        results.push({ type: "group", data: group })
      }
    })

    // Search students
    students.forEach((student) => {
      if (
        student.name.toLowerCase().includes(lowerQuery) ||
        student.email.toLowerCase().includes(lowerQuery) ||
        student.id.toLowerCase().includes(lowerQuery)
      ) {
        results.push({ type: "student", data: student })
      }
    })

    setSearchResults(results.slice(0, 8))
    setShowResults(true)
  }

  const handleResultClick = (result: any) => {
    if (result.type === "course") {
      router.push(`/courses/${result.data.id}`)
    } else if (result.type === "group") {
      router.push(`/groups/${result.data.id}`)
    } else if (result.type === "student") {
      router.push(`/students/${result.data.id}`)
    }
    setShowResults(false)
    setSearchQuery("")
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur-xl supports-[backdrop-filter]:bg-background/80">
      <nav className="container mx-auto flex items-center justify-between gap-4 px-4 py-4 lg:px-8">
        <Link href="/" className="text-2xl font-bold text-gradient hover:scale-105 transition-transform">
          Joylinks IT Academy
        </Link>

        {/* Desktop Navigation */}
        <ul className="hidden md:flex gap-8 list-none">
          <li>
            <Link href="/" className="font-medium text-foreground/80 transition-all hover:text-primary hover:scale-105">
              Bosh sahifa
            </Link>
          </li>
          <li>
            <Link
              href="/courses"
              className="font-medium text-foreground/80 transition-all hover:text-accent hover:scale-105"
            >
              Kurslar
            </Link>
          </li>
          <li>
            <Link
              href="/apply"
              className="font-medium text-foreground/80 transition-all hover:text-primary hover:scale-105"
            >
              Ariza
            </Link>
          </li>
        </ul>

        <div className="hidden md:block relative">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Qidirish..."
              className="min-w-[250px] pl-9 bg-secondary/50 border-border/50 focus:border-primary transition-all"
              value={searchQuery}
              onChange={(e) => handleSearch(e.target.value)}
              onFocus={() => searchResults.length > 0 && setShowResults(true)}
              onBlur={() => setTimeout(() => setShowResults(false), 200)}
            />
          </div>

          {showResults && searchResults.length > 0 && (
            <div className="absolute top-full mt-2 w-full min-w-[300px] bg-card border border-border rounded-lg shadow-2xl overflow-hidden">
              {searchResults.map((result, index) => (
                <button
                  key={index}
                  onClick={() => handleResultClick(result)}
                  className="w-full px-4 py-3 text-left hover:bg-secondary/50 transition-colors border-b border-border/30 last:border-0"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`text-xs px-2 py-1 rounded-full ${
                        result.type === "course"
                          ? "bg-primary/20 text-primary"
                          : result.type === "group"
                            ? "bg-accent/20 text-accent"
                            : "bg-chart-3/20 text-chart-3"
                      }`}
                    >
                      {result.type === "course" ? "Kurs" : result.type === "group" ? "Guruh" : "Talaba"}
                    </span>
                    <div className="flex-1">
                      <div className="font-medium">{result.data.name}</div>
                      {result.type === "course" && (
                        <div className="text-xs text-muted-foreground">{result.data.level}</div>
                      )}
                      {result.type === "group" && (
                        <div className="text-xs text-muted-foreground">{result.data.teacher}</div>
                      )}
                      {result.type === "student" && (
                        <div className="text-xs text-muted-foreground">{result.data.email}</div>
                      )}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Mobile Menu Button */}
        <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X /> : <Menu />}
        </Button>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-border/40 bg-background/95 backdrop-blur-xl">
          <div className="container mx-auto px-4 py-4 space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Qidirish..."
                className="w-full pl-9 bg-secondary/50"
                value={searchQuery}
                onChange={(e) => handleSearch(e.target.value)}
              />
            </div>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/"
                  className="block py-2 font-medium hover:text-primary transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Bosh sahifa
                </Link>
              </li>
              <li>
                <Link
                  href="/courses"
                  className="block py-2 font-medium hover:text-accent transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Kurslar
                </Link>
              </li>
              <li>
                <Link
                  href="/apply"
                  className="block py-2 font-medium hover:text-primary transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Ariza
                </Link>
              </li>
            </ul>
          </div>
        </div>
      )}
    </header>
  )
}
