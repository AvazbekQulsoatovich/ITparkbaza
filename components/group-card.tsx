import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, Calendar, User, ArrowRight } from "lucide-react"
import type { Group } from "@/lib/data"

interface GroupCardProps {
  group: Group
}

export function GroupCard({ group }: GroupCardProps) {
  return (
    <Link href={`/groups/${group.id}`} className="group">
      <Card className="h-full gradient-border transition-all hover:scale-105 cursor-pointer group-hover:shadow-2xl group-hover:shadow-accent/20">
        <CardHeader>
          <div className="flex items-start justify-between">
            <CardTitle className="text-xl group-hover:text-accent transition-colors">{group.name}</CardTitle>
            <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-accent group-hover:translate-x-1 transition-all" />
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center gap-2 text-sm">
            <User className="h-4 w-4 text-accent" />
            <span className="text-muted-foreground">O'qituvchi:</span>
            <span className="font-medium">{group.teacher}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Calendar className="h-4 w-4" />
            <span>
              {group.startDate} - {group.endDate}
            </span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Users className="h-4 w-4" />
            <span>{group.students} talaba</span>
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
