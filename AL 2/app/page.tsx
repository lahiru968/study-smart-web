import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { SubjectCard } from "@/components/subject-card"
import { AboutSection } from "@/components/about-section"
import { Footer } from "@/components/footer"
import { AnimatedBackground } from "@/components/animated-background"
import { subjects } from "@/lib/past-papers-data"

export default function HomePage() {
  return (
    <div className="relative min-h-screen flex flex-col">
      <AnimatedBackground />
      <Header />
      
      <main className="flex-1">
        <HeroSection />

        {/* Subjects Section */}
        <section id="subjects" className="py-20">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="mx-auto mb-12 max-w-2xl text-center">
              <h2 className="font-[family-name:var(--font-playfair)] text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                <span className="text-balance">Choose Your Subject</span>
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Select a subject to access past papers and marking schemes from 2016 to 2024.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {subjects.map((subject, index) => (
                <SubjectCard key={subject.id} subject={subject} index={index} />
              ))}
            </div>
          </div>
        </section>

        <AboutSection />
      </main>

      <Footer />
    </div>
  )
}
