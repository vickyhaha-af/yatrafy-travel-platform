import { DestinationPageClient } from "@/components/destinations/destination-page-client"

export async function generateStaticParams() {
  return [
    { id: "bali" },
    { id: "maldives" },
    { id: "japan" },
    { id: "switzerland" },
    { id: "thailand" },
    { id: "greece" },
    { id: "iceland" },
    { id: "morocco" },
  ]
}

export default async function DestinationPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  return <DestinationPageClient destinationId={id} />
}
