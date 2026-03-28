import { Target, Clock, Shield, CheckCircle } from "lucide-react"

const features = [
  {
    icon: Target,
    title: "Comprehensive Coverage",
    description: "Access past papers from 2016 to 2024, covering all major topics in each subject.",
  },
  {
    icon: Clock,
    title: "Always Updated",
    description: "We continuously update our collection with the latest examination papers.",
  },
  {
    icon: Shield,
    title: "Reliable Resources",
    description: "All papers and marking schemes are sourced from official examination bodies.",
  },
]

export function AboutSection() {
  return (
    <section id="about" className="bg-muted/30 py-20">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Content */}
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm text-muted-foreground">
              <CheckCircle className="h-4 w-4 text-secondary" />
              <span>About Study Smart</span>
            </div>
            
            <h2 className="font-[family-name:var(--font-playfair)] text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              <span className="text-balance">
                Empowering Students to Achieve Their Best
              </span>
            </h2>
            
            <p className="text-lg leading-relaxed text-muted-foreground">
              Study Smart is dedicated to providing Sri Lankan A/L students with free, easy access to past examination papers and marking schemes. 
              Our mission is to help every student prepare effectively and achieve academic success.
            </p>
            
            <ul className="space-y-3">
              {[
                "Download papers instantly as PDFs",
                "View official marking schemes",
                "Filter by year for quick access",
                "Mobile-friendly interface",
              ].map((item, index) => (
                <li key={index} className="flex items-center gap-3 text-muted-foreground">
                  <div className="flex h-5 w-5 items-center justify-center rounded-full bg-primary/10">
                    <CheckCircle className="h-3 w-3 text-primary" />
                  </div>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Features Grid */}
          <div className="grid gap-6 sm:grid-cols-1">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="group rounded-xl border border-border bg-card p-6 transition-all duration-300 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <feature.icon className="h-6 w-6" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-semibold text-foreground">{feature.title}</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
