import { Button } from "@/components/ui/button"

export default function Page() {
  return (
    <main className="p-8 space-y-4">
      <div className="flex gap-3">
        <Button>Book a Demo</Button>
        <Button variant="outline">See Pricing</Button>
      </div>
    </main>
  )
}
