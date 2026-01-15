import { Sparkles, Wand2, Shield, CreditCard } from "lucide-react"

const steps = [
  {
    icon: Sparkles,
    title: "Share Your Dreams",
    description: "Tell us your preferences, budget, and travel style. Or paste an inspiring reel!",
    color: "bg-violet-500",
  },
  {
    icon: Wand2,
    title: "AI Creates Magic",
    description: "Our AI crafts a personalized day-by-day itinerary with local gems and optimal routes.",
    color: "bg-primary",
  },
  {
    icon: Shield,
    title: "Travel Protected",
    description: "Varan Shield monitors your trip 24/7 with real-time alerts and instant rebooking.",
    color: "bg-emerald-500",
  },
  {
    icon: CreditCard,
    title: "Book Seamlessly",
    description: "One-click booking for flights, hotels, and experiences with best price guarantee.",
    color: "bg-amber-500",
  },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-16 md:py-24 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-14">
          <p className="text-sm font-medium text-primary mb-2 uppercase tracking-wide">How It Works</p>
          <h2 className="font-serif text-3xl md:text-4xl font-semibold text-foreground mb-3 text-balance">
            From dream to destination in 4 steps
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            We handle everything so you can focus on making memories
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connection Line */}
          <div className="hidden lg:block absolute top-16 left-[12%] right-[12%] h-0.5 bg-border" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
            {steps.map((step, index) => (
              <div key={index} className="relative text-center">
                {/* Icon */}
                <div className="relative z-10 mx-auto w-20 h-20 rounded-2xl bg-card shadow-lg border border-border flex items-center justify-center mb-5">
                  <div className={`w-12 h-12 rounded-xl ${step.color} flex items-center justify-center`}>
                    <step.icon className="w-6 h-6 text-white" />
                  </div>
                  {/* Step Number */}
                  <span className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-foreground text-background text-sm font-semibold flex items-center justify-center">
                    {index + 1}
                  </span>
                </div>

                {/* Content */}
                <h3 className="font-semibold text-foreground text-lg mb-2">{step.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed max-w-xs mx-auto">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
