import { notFound } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, Cog, FlaskConical, Laptop, BookOpen, Calendar } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PapersTable } from "@/components/papers-table"
import { AnimatedBackground } from "@/components/animated-background"
import { Button } from "@/components/ui/button"
import { subjects, getSubjectById } from "@/lib/past-papers-data"

const iconMap = {
  cog: Cog,
  flask: FlaskConical,
  laptop: Laptop,
}

export function generateStaticParams() {
  return subjects.map((subject) => ({
    id: subject.id,
  }))
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const subject = getSubjectById(id)
  
  if (!subject) {
    return {
      title: "Subject Not Found",
    }
  }

  const subjectKeywords: Record<string, string[]> = {
    'engineering-technology': ['Engineering Technology Past Papers Sri Lanka', 'ET past papers', 'A/L Engineering Technology marking schemes', 'Technology stream ET papers'],
    'science-for-technology': ['SFT Sinhala Medium Past Papers', 'Science for Technology Past Papers', 'A/L SFT marking schemes', 'Technology stream SFT papers'],
    'ict': ['A/L ICT Past Papers', 'ICT marking schemes Sri Lanka', 'Information Communication Technology A/L', 'ICT past papers download'],
  }

  return {
    title: `${subject.title} Past Papers 2016-2024`,
    description: `Download free A/L ${subject.title} past papers and marking schemes from 2016 to 2024. ${subject.shortTitle} Sinhala Medium past papers for Sri Lankan students.`,
    keywords: subjectKeywords[id] || [],
    openGraph: {
      title: `${subject.title} Past Papers | Study Smart`,
      description: `Access ${subject.shortTitle} past papers and marking schemes from 2016-2024. Free download for A/L Technology students.`,
      type: 'article',
      url: `https://studysmart.lk/subject/${id}`,
    },
  }
}

export default async function SubjectPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const subject = getSubjectById(id)

  if (!subject) {
    notFound()
  }

  const Icon = iconMap[subject.icon as keyof typeof iconMap] || Cog

  // Get adjacent subjects for navigation
  const currentIndex = subjects.findIndex((s) => s.id === subject.id)
  const prevSubject = currentIndex > 0 ? subjects[currentIndex - 1] : null
  const nextSubject = currentIndex < subjects.length - 1 ? subjects[currentIndex + 1] : null

  return (
    <div className="relative min-h-screen flex flex-col">
      <AnimatedBackground />
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden border-b border-border/50">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,transparent_0%,transparent_49%,var(--border)_50%,transparent_51%,transparent_100%)] bg-[length:60px_60px] opacity-20" />
          <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_0%,transparent_49%,var(--border)_50%,transparent_51%,transparent_100%)] bg-[length:60px_60px] opacity-20" />

          <div className="container relative mx-auto px-4 py-12 lg:px-8 lg:py-16">
            {/* Breadcrumb */}
            <Button asChild variant="ghost" size="sm" className="mb-6 gap-2 text-muted-foreground hover:text-foreground">
              <Link href="/#subjects">
                <ArrowLeft className="h-4 w-4" />
                Back to Subjects
              </Link>
            </Button>

            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-8">
              {/* Icon */}
              <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-primary/80 text-primary-foreground shadow-xl shadow-primary/30">
                <Icon className="h-10 w-10" />
              </div>

              {/* Info */}
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                    <BookOpen className="h-3 w-3" />
                    {subject.shortTitle}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-secondary/10 px-3 py-1 text-xs font-medium text-secondary-foreground">
                    <Calendar className="h-3 w-3" />
                    2016 - 2024
                  </span>
                </div>
                <h1 className="font-[family-name:var(--font-playfair)] text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                  {subject.title}
                </h1>
                <p className="max-w-2xl text-muted-foreground">
                  {subject.description}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Papers Table Section */}
        <section className="py-12 lg:py-16">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="mb-8">
              <h2 className="font-[family-name:var(--font-playfair)] text-2xl font-bold text-foreground">
                Past Papers & Marking Schemes
              </h2>
              <p className="mt-2 text-muted-foreground">
                Click on the buttons to download past papers or view marking schemes.
              </p>
            </div>

            <PapersTable papers={subject.papers} subjectTitle={subject.title} />
          </div>
        </section>

        {/* Navigation to Other Subjects */}
        <section className="border-t border-border/50 py-12">
          <div className="container mx-auto px-4 lg:px-8">
            <h3 className="mb-6 text-center font-semibold text-foreground">
              Explore Other Subjects
            </h3>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              {prevSubject && (
                <Button asChild variant="outline" className="gap-2">
                  <Link href={`/subject/${prevSubject.id}`}>
                    <ArrowLeft className="h-4 w-4" />
                    {prevSubject.shortTitle}
                  </Link>
                </Button>
              )}
              {nextSubject && (
                <Button asChild variant="outline" className="gap-2">
                  <Link href={`/subject/${nextSubject.id}`}>
                    {nextSubject.shortTitle}
                    <ArrowLeft className="h-4 w-4 rotate-180" />
                  </Link>
                </Button>
              )}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
