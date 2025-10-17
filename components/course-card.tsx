import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Users, Clock, ArrowRight } from "lucide-react"
import type { Course } from "@/lib/data"

interface CourseCardProps {
  course: Course
}

export function CourseCard({ course }: CourseCardProps) {
  const getLevelColor = (level: string) => {
    switch (level) {
      case "Boshlang'ich":
        return "bg-chart-4/20 text-chart-4 border-chart-4/30"
      case "O'rta":
        return "bg-chart-5/20 text-chart-5 border-chart-5/30"
      case "Ilg'or":
        return "bg-chart-3/20 text-chart-3 border-chart-3/30"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  return (
    <Link href={`/courses/${course.id}`} className="group">
      <Card className="h-full gradient-border transition-all hover:scale-105 cursor-pointer overflow-hidden group-hover:shadow-2xl group-hover:shadow-primary/20">
        <CardHeader className="relative">
          <div className="flex items-start justify-between mb-2">
            <CardTitle className="text-xl group-hover:text-primary transition-colors">{course.name}</CardTitle>
            <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
          </div>
          <Badge className={`${getLevelColor(course.level)} border w-fit`}>{course.level}</Badge>
          <CardDescription className="text-base mt-3 leading-relaxed">{course.description}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Clock className="h-4 w-4" />
              <span>{course.duration}</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Users className="h-4 w-4" />
              <span>{course.students} talaba</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
