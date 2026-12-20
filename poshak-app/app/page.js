import { Button, Card, Input } from "@/components/ui";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-background px-5 py-8 text-foreground sm:px-8 sm:py-12">
      <div className="mx-auto max-w-5xl">
        <header className="flex items-center justify-between border-b border-border pb-5">
          <a aria-label="Poshak home" className="font-semibold tracking-[0.12em]" href="#">
            POSHAK
          </a>

          <Link href="/login">
  <Button>Login</Button>
</Link>  
        </header>

        <section className="grid gap-3 border-b border-border py-12 sm:py-16">
          <p className="text-xs font-semibold uppercase text-[#8b5a3c]">
            Shared components
          </p>
          <h1 className="max-w-2xl font-serif text-4xl leading-tight sm:text-5xl">
            A thoughtful starting point.
          </h1>
          <p className="max-w-xl text-sm leading-6 text-muted sm:text-base">
            Button, input, and card components for the Poshak marketplace.
          </p>
        </section>

        <div className="grid gap-10 py-10 md:grid-cols-2 md:gap-x-16">
          <section aria-labelledby="buttons-heading" className="grid content-start gap-5">
            <div className="flex items-baseline gap-3">
              <span className="font-mono text-xs text-[#8b5a3c]">01</span>
              <h2 className="text-lg font-semibold" id="buttons-heading">
                Buttons
              </h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button>Primary action</Button>
              <Button variant="outline">Outline action</Button>
            </div>
          </section>

          <section aria-labelledby="input-heading" className="grid content-start gap-5">
            <div className="flex items-baseline gap-3">
              <span className="font-mono text-xs text-[#8b5a3c]">02</span>
              <h2 className="text-lg font-semibold" id="input-heading">
                Input
              </h2>
            </div>
            <Input
              label="Store name"
              placeholder="e.g. Poshak Studio"
              error="Please enter a store name."
            />
          </section>

          <section aria-labelledby="card-heading" className="grid content-start gap-5 md:col-span-2">
            <div className="flex items-baseline gap-3">
              <span className="font-mono text-xs text-[#8b5a3c]">03</span>
              <h2 className="text-lg font-semibold" id="card-heading">
                Card
              </h2>
            </div>
            <Card className="grid gap-5 sm:grid-cols-[1fr_auto] sm:items-center">
              <div className="grid gap-2">
                <p className="text-xs font-semibold uppercase text-[#8b5a3c]">
                  Seller profile
                </p>
                <h3 className="font-serif text-2xl">Sajilo Sutra</h3>
                <p className="text-sm leading-6 text-muted">
                  Hand-finished pieces, made for everyday celebrations.
                </p>
              </div>
              <Button variant="outline">View store</Button>
            </Card>
          </section>
        </div>
      </div>
    </main>
  );
}