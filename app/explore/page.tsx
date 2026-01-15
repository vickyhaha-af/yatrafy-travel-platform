import { Suspense } from "react"
import { ExplorePageClient } from "@/components/explore/explore-page-client"

export const metadata = {
  title: "Explore Destinations - Yatrafy",
  description: "Discover your perfect travel destination with Yatrafy",
}

export default function ExplorePage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ExplorePageClient />
    </Suspense>
  )
}
