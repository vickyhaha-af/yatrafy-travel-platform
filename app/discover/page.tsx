import { DiscoverySwiper } from "@/components/discovery/discovery-swiper"

export const metadata = {
  title: "Travel Tinder - Yatrafy",
  description: "Swipe through destinations to discover your perfect trip",
}

export default function DiscoverPage() {
  return (
    <main className="min-h-screen bg-background">
      <DiscoverySwiper />
    </main>
  )
}
