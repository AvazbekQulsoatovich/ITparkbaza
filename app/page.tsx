import Link from "next/link"
import { Header } from "@/components/header"
import { VideoBackground } from "@/components/video-background"
import { CourseCard } from "@/components/course-card"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { courses } from "@/lib/data"
import { GraduationCap, Users, BookOpen, TrendingUp, Sparkles } from "lucide-react"

export default function HomePage() {
  const featuredCourses = courses.slice(0, 6)

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <section className="relative overflow-hidden py-32 lg:py-40">
        <VideoBackground />

        <div className="container relative z-20 mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8 animate-pulse">
              <Sparkles className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium text-primary">Zamonaviy IT Ta'lim Markazi</span>
            </div>

            <h1 className="text-5xl lg:text-7xl font-bold mb-6 text-balance">
              <span className="text-outline text-foreground">IT Sohasida</span>
              <br />
              <span className="text-gradient">Karyerangizni Boshlang</span>
            </h1>

            <p className="text-xl lg:text-2xl mb-10 text-pretty leading-relaxed text-foreground/80 max-w-2xl mx-auto">
              Joylinks IT Academy - zamonaviy texnologiyalarni o'rganish va professional mutaxassis bo'lish uchun eng
              yaxshi tanlov
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                asChild
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/50 hover:shadow-xl hover:shadow-primary/60 transition-all hover:scale-105"
              >
                <Link href="/courses">Kurslarni ko'rish</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-2 border-accent text-accent hover:bg-accent hover:text-accent-foreground transition-all hover:scale-105 bg-transparent"
              >
                <Link href="/apply">Ariza topshirish</Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Decorative gradient orbs */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/30 rounded-full blur-3xl animate-float" />
        <div
          className="absolute bottom-20 right-10 w-96 h-96 bg-accent/30 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "2s" }}
        />
      </section>

      <section className="py-16 relative">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="gradient-border hover:scale-105 transition-transform">
              <CardContent className="flex flex-col items-center justify-center p-8">
                <Users className="h-14 w-14 text-primary mb-4" />
                <div className="text-5xl font-bold mb-2 text-gradient">500+</div>
                <div className="text-muted-foreground text-center font-medium">Talabalar</div>
              </CardContent>
            </Card>
            <Card className="gradient-border hover:scale-105 transition-transform">
              <CardContent className="flex flex-col items-center justify-center p-8">
                <BookOpen className="h-14 w-14 text-accent mb-4" />
                <div className="text-5xl font-bold mb-2 text-gradient">12</div>
                <div className="text-muted-foreground text-center font-medium">Kurslar</div>
              </CardContent>
            </Card>
            <Card className="gradient-border hover:scale-105 transition-transform">
              <CardContent className="flex flex-col items-center justify-center p-8">
                <GraduationCap className="h-14 w-14 text-chart-3 mb-4" />
                <div className="text-5xl font-bold mb-2 text-gradient">40+</div>
                <div className="text-muted-foreground text-center font-medium">Guruhlar</div>
              </CardContent>
            </Card>
            <Card className="gradient-border hover:scale-105 transition-transform">
              <CardContent className="flex flex-col items-center justify-center p-8">
                <TrendingUp className="h-14 w-14 text-chart-4 mb-4" />
                <div className="text-5xl font-bold mb-2 text-gradient">95%</div>
                <div className="text-muted-foreground text-center font-medium">Muvaffaqiyat</div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-20 relative">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold mb-4 text-balance">
              <span className="text-gradient">Bizning Kurslar</span>
            </h2>
            <p className="text-xl text-muted-foreground text-pretty max-w-2xl mx-auto">
              Eng so'ralgan va samarali kurslarimiz bilan tanishing
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
            {featuredCourses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
          <div className="text-center">
            <Button
              asChild
              size="lg"
              className="bg-primary hover:bg-primary/90 shadow-lg shadow-primary/50 hover:shadow-xl hover:shadow-primary/60 transition-all hover:scale-105"
            >
              <Link href="/courses">Barcha kurslarni ko'rish</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
