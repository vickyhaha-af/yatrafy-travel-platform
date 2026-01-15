import { Shield, Star, Clock, Award } from "lucide-react"

const trustItems = [
  { icon: Star, label: "4.9 Rated", sublabel: "6000+ reviews" },
  { icon: Shield, label: "Varan Shield", sublabel: "24/7 Protection" },
  { icon: Clock, label: "100% Customized", sublabel: "Your way" },
  { icon: Award, label: "Best Price", sublabel: "Guaranteed" },
]

export function TrustBanner() {
  return (
    <section className="py-6 bg-secondary/30 border-y border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-center lg:justify-between gap-6 lg:gap-4">
          {trustItems.map((item, index) => (
            <div key={index} className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <item.icon className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">{item.label}</p>
                <p className="text-xs text-muted-foreground">{item.sublabel}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
