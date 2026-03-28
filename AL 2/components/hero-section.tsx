import { ArrowDown, GraduationCap, FileText, Award } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      {/* Subtle grid pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,transparent_0%,transparent_49%,var(--border)_50%,transparent_51%,transparent_100%)] bg-[length:60px_60px] opacity-20" />
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_0%,transparent_49%,var(--border)_50%,transparent_51%,transparent_100%)] bg-[length:60px_60px] opacity-20" />
      
      <div className="container relative mx-auto px-4 py-20 lg:px-8 lg:py-32">
        <div className="mx-auto max-w-4xl text-center">
          {/* Badge */}
          <div className="glass mb-6 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-foreground/80 shadow-lg shadow-primary/5">
            <GraduationCap className="h-4 w-4 text-primary" />
            <span>A/L Past Papers 2016-2024</span>
          </div>

          {/* Main Heading */}
          <h1 className="font-[family-name:var(--font-playfair)] text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            <span className="text-balance">
              Your Path to
            </span>
            <br />
            <span className="text-primary">Academic Excellence</span>
          </h1>

          {/* Subheading */}
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Access comprehensive A/L past papers and marking schemes for Engineering Technology, Science for Technology, and ICT. 
            Prepare smarter, not harder.
          </p>

          {/* CTA Buttons */}
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button asChild size="lg" className="gap-2 px-8">
              <Link href="#subjects">
                Browse Papers
                <ArrowDown className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="px-8">
              <Link href="#about">Learn More</Link>
            </Button>
          </div>

          {/* Stats */}
          <div className="glass mx-auto mt-16 grid max-w-2xl grid-cols-3 gap-8 rounded-2xl px-8 py-8 shadow-lg shadow-primary/5">
            <div className="text-center">
              <div className="flex items-center justify-center gap-2">
                <FileText className="h-5 w-5 text-primary" />
                <span className="font-[family-name:var(--font-playfair)] text-3xl font-bold text-foreground">27</span>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">Past Papers</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-2">
                <Award className="h-5 w-5 text-secondary" />
                <span className="font-[family-name:var(--font-playfair)] text-3xl font-bold text-foreground">3</span>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">Subjects</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-2">
                <GraduationCap className="h-5 w-5 text-primary" />
                <span className="font-[family-name:var(--font-playfair)] text-3xl font-bold text-foreground">9</span>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">Years Covered</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
