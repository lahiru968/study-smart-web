import Link from "next/link"
import { FileQuestion, ArrowLeft, Home } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export default function SubjectNotFound() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 flex items-center justify-center py-20">
        <div className="container mx-auto px-4 text-center">
          <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-muted">
            <FileQuestion className="h-12 w-12 text-muted-foreground" />
          </div>
          
          <h1 className="font-[family-name:var(--font-playfair)] text-3xl font-bold text-foreground">
            Subject Not Found
          </h1>
          
          <p className="mx-auto mt-4 max-w-md text-muted-foreground">
            The subject you&apos;re looking for doesn&apos;t exist or may have been removed. Please check the URL or return to the homepage.
          </p>
          
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button asChild className="gap-2">
              <Link href="/">
                <Home className="h-4 w-4" />
                Go to Homepage
              </Link>
            </Button>
            <Button asChild variant="outline" className="gap-2">
              <Link href="/#subjects">
                <ArrowLeft className="h-4 w-4" />
                Browse Subjects
              </Link>
            </Button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
