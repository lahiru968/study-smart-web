import Link from "next/link"
import { BookOpen, Mail, MapPin } from "lucide-react"

export function Footer() {
  return (
    <footer id="contact" className="border-t border-border bg-card">
      <div className="container mx-auto px-4 py-12 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <BookOpen className="h-5 w-5" />
              </div>
              <span className="font-[family-name:var(--font-playfair)] text-xl font-bold tracking-tight text-foreground">
                Study Smart
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Your trusted resource for A/L past papers and marking schemes. Helping students excel in their examinations.
            </p>
          </div>

          {/* Quick Links */}
          <nav className="space-y-4" aria-label="Subject navigation">
            <h3 className="font-semibold text-foreground">Subjects</h3>
            <ul className="flex flex-col gap-2">
              <li>
                <Link 
                  href="/subject/engineering-technology" 
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  Engineering Technology
                </Link>
              </li>
              <li>
                <Link 
                  href="/subject/science-for-technology" 
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  Science for Technology
                </Link>
              </li>
              <li>
                <Link 
                  href="/subject/ict" 
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  ICT
                </Link>
              </li>
            </ul>
          </nav>

          {/* Resources */}
          <nav className="space-y-4" aria-label="Resources navigation">
            <h3 className="font-semibold text-foreground">Resources</h3>
            <ul className="flex flex-col gap-2">
              <li>
                <Link 
                  href="/#subjects" 
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  Past Papers
                </Link>
              </li>
              <li>
                <Link 
                  href="/#subjects" 
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  Marking Schemes
                </Link>
              </li>
              <li>
                <Link 
                  href="/#about" 
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  Study Tips
                </Link>
              </li>
            </ul>
          </nav>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Contact Us</h3>
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Mail className="h-4 w-4 text-primary" />
                <span>support@studysmart.lk</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 text-primary" />
                <span>Colombo, Sri Lanka</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 sm:flex-row">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Study Smart. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <Link 
              href="#" 
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              Privacy Policy
            </Link>
            <Link 
              href="#" 
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
