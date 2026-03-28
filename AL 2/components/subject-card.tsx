import Link from "next/link"
import { Cog, FlaskConical, Laptop, ArrowRight } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import type { SubjectData } from "@/lib/past-papers-data"

const iconMap = {
  cog: Cog,
  flask: FlaskConical,
  laptop: Laptop,
}

interface SubjectCardProps {
  subject: SubjectData
  index: number
}

export function SubjectCard({ subject, index }: SubjectCardProps) {
  const Icon = iconMap[subject.icon as keyof typeof iconMap] || Cog

  return (
    <Link href={`/subject/${subject.id}`} className="group block">
      <Card className="glass-card relative h-full overflow-hidden rounded-2xl border-white/20 transition-all duration-500 hover:scale-[1.02] hover:border-primary/30 hover:shadow-xl hover:shadow-primary/10">
        {/* Gradient overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/5 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        
        {/* Shine effect */}
        <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
          <div className="absolute -inset-full top-0 h-[200%] w-1/2 -rotate-12 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        </div>
        
        <CardHeader className="relative z-10 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 text-primary shadow-inner transition-all duration-500 group-hover:from-primary group-hover:to-primary/80 group-hover:text-primary-foreground group-hover:shadow-lg group-hover:shadow-primary/20">
              <Icon className="h-6 w-6" />
            </div>
            <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              0{index + 1}
            </span>
          </div>
          
          <div className="space-y-2">
            <CardTitle className="font-[family-name:var(--font-playfair)] text-xl font-semibold tracking-tight text-foreground">
              {subject.title}
            </CardTitle>
            <CardDescription className="text-sm leading-relaxed text-muted-foreground">
              {subject.description}
            </CardDescription>
          </div>
        </CardHeader>

        <CardContent className="relative z-10 pt-0">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span className="font-medium">{subject.papers.length}</span>
              <span>Years Available</span>
            </div>
            <div className="flex items-center gap-1 text-sm font-medium text-primary opacity-0 transition-all duration-300 group-hover:opacity-100">
              <span>View Papers</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
