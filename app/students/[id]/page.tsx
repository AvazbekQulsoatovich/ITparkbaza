"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { getStudentById, getGroupById, getCourseById, courseCurriculum } from "@/lib/data"
import { ArrowLeft, Mail, Phone, Calendar, Award, Download, Eye } from "lucide-react"
import Link from "next/link"
import { notFound } from "next/navigation"

export default function StudentProfilePage({ params }: { params: { id: string } }) {
  const student = getStudentById(params.id)

  const [isDownloading, setIsDownloading] = useState(false)

  if (!student) {
    notFound()
  }

  const group = getGroupById(student.groupId)
  const course = group ? getCourseById(group.courseId) : null
  const curriculum = course ? courseCurriculum[course.id] : null

  const calculateAverageScore = () => {
    const allScores = Object.values(student.examResults).flat()
    if (allScores.length === 0) return 0
    const total = allScores.reduce((sum, result) => sum + result.score, 0)
    return Math.round(total / allScores.length)
  }

  const averageScore = calculateAverageScore()

  const handleDownloadCertificate = async () => {
    setIsDownloading(true)
    await new Promise((resolve) => setTimeout(resolve, 1500))
    alert("Sertifikat yuklab olindi!")
    setIsDownloading(false)
  }

  const handleViewCertificate = () => {
    alert("Sertifikat ko'rinishi ochilmoqda...")
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <section className="py-16">
        <div className="container mx-auto px-4 lg:px-8 max-w-5xl">
          <Button asChild variant="ghost" className="mb-6">
            <Link href={`/groups/${student.groupId}`}>
              <ArrowLeft className="mr-2 h-4 w-4" />
              Orqaga
            </Link>
          </Button>

          {/* Profile Header */}
          <Card className="mb-8 border-2">
            <CardHeader>
              <CardTitle className="text-3xl">{student.name}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center gap-2">
                  <Mail className="h-5 w-5 text-muted-foreground" />
                  <span>{student.email}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="h-5 w-5 text-muted-foreground" />
                  <span>{student.phone}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-muted-foreground" />
                  <span>Qabul: {student.enrollDate}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-medium">Guruh:</span>
                  <span>{group?.name}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Progress Section */}
          {curriculum && (
            <Card className="mb-8 border-2">
              <CardHeader>
                <CardTitle>O'quv Jarayoni</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="font-medium">Umumiy Progress</span>
                    <span className="text-muted-foreground">
                      {student.currentMonth} / {curriculum.months.length} oy
                    </span>
                  </div>
                  <Progress value={(student.currentMonth / curriculum.months.length) * 100} className="h-3" />
                </div>

                <div className="space-y-4">
                  {curriculum.months.map((month) => (
                    <div key={month.month} className="space-y-2">
                      <div className="flex items-center gap-2">
                        <Badge
                          variant={month.month <= student.currentMonth ? "default" : "outline"}
                          className={month.month <= student.currentMonth ? "bg-[#ff7a00]" : ""}
                        >
                          {month.month}-oy
                        </Badge>
                        <span className="font-medium">
                          {month.month <= student.currentMonth ? "Yakunlandi" : "Kutilmoqda"}
                        </span>
                      </div>
                      <ul className="ml-6 space-y-1">
                        {month.topics.map((topic, idx) => (
                          <li key={idx} className="text-sm text-muted-foreground">
                            • {topic}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Exam Results */}
          <Card className="mb-8 border-2">
            <CardHeader>
              <CardTitle>Imtihon Natijalari</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between p-4 bg-secondary rounded-lg">
                <span className="text-lg font-medium">O'rtacha ball:</span>
                <span className="text-3xl font-bold text-[#ff7a00]">{averageScore}%</span>
              </div>

              {Object.entries(student.examResults).map(([month, results]) => (
                <div key={month} className="space-y-3">
                  <h3 className="font-semibold text-lg">{month}</h3>
                  <div className="space-y-2">
                    {results.map((result, idx) => (
                      <div key={idx} className="flex items-center justify-between p-3 bg-secondary/50 rounded-lg">
                        <span>{result.subject}</span>
                        <div className="flex items-center gap-3">
                          <Progress value={(result.score / result.maxScore) * 100} className="w-32 h-2" />
                          <span className="font-medium min-w-[60px] text-right">
                            {result.score}/{result.maxScore}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Certificate Section */}
          {student.hasCertificate && (
            <Card className="border-2 bg-gradient-to-br from-[#ff7a00]/10 to-[#ff9933]/10">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="h-6 w-6 text-[#ff7a00]" />
                  Tabriklaymiz!
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-lg">
                  Siz kursni muvaffaqiyatli yakunladingiz va sertifikat olish huquqiga ega bo'ldingiz.
                </p>
                <div className="flex gap-4">
                  <Button
                    className="bg-[#ff7a00] hover:bg-[#ff9933]"
                    onClick={handleDownloadCertificate}
                    disabled={isDownloading}
                  >
                    <Download className="mr-2 h-4 w-4" />
                    {isDownloading ? "Yuklanmoqda..." : "Sertifikatni yuklab olish"}
                  </Button>
                  <Button variant="outline" className="border-2 bg-transparent" onClick={handleViewCertificate}>
                    <Eye className="mr-2 h-4 w-4" />
                    Sertifikatni ko'rish
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </section>
    </div>
  )
}
