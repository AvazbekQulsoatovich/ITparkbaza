import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Mail, Phone, Calendar, ArrowRight } from "lucide-react"
import type { Student } from "@/lib/data"

interface StudentCardProps {
  student: Student
}

export function StudentCard({ student }: StudentCardProps) {
  
  return (
    <Link href={`/students/${student.id}`} className="group">
      <Card className="h-full gradient-border transition-all hover:scale-105 cursor-pointer group-hover:shadow-2xl group-hover:shadow-chart-3/20">
        <CardHeader>
          <div className="flex items-start justify-between">
            <CardTitle className="text-xl group-hover:text-chart-3 transition-colors">{student.name}</CardTitle>
            <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-chart-3 group-hover:translate-x-1 transition-all" />
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center gap-2 text-sm">
            <Mail className="h-4 w-4 text-chart-3" />
            <span className="text-muted-foreground truncate">{student.email}</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Phone className="h-4 w-4 text-chart-3" />
            <span className="text-muted-foreground">{student.phone}</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Calendar className="h-4 w-4 text-muted-foreground" />
            <span className="text-muted-foreground">Qabul: {student.enrollDate}</span>
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
