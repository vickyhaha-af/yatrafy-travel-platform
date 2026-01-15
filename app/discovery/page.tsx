import { DiscoverySwiper } from "@/components/discovery/discovery-swiper"

export const metadata = {
  title: "Discovery Mode - Yatrafy",
  description: "Swipe through destinations to discover your perfect trip",
}

export default function DiscoveryPage() {
  return (
    <main className="min-h-screen bg-background">
      <DiscoverySwiper />
    </main>
  )
}
