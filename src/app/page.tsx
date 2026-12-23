import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card";
import { Zap, Shield, Code2, BarChart3, Rocket } from "lucide-react";

const features = [
  { icon: Zap, title: "Blazing Fast", description: "Server-rendered React with App Router for instant navigation." },
  { icon: Shield, title: "Secure by Default", description: "Mock auth with a clear path to real providers." },
  { icon: Code2, title: "TypeScript First", description: "Full type safety from setup to production build." },
  { icon: BarChart3, title: "Analytics Ready", description: "Plug in your metrics without touching the template." },
  { icon: Rocket, title: "Deploy Now", description: "Build and run with Vercel or any Node host." },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <header className="border-b border-border">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link href="/" className="text-xl font-bold tracking-tight">SaaS Starter</Link>
          <nav className="flex items-center gap-4">
            <Link href="/pricing">Pricing</Link>
            <Link href="/login"><Button size="sm" variant="outline">Sign in</Button></Link>
          </nav>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-6 py-20 text-center">
        <h1 className="text-5xl font-extrabold tracking-tight">
          Build your SaaS in <span className="text-primary">an afternoon</span>
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          A complete starter with auth, dashboard, settings, pricing, and a reusable component library.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Link href="/signup"><Button size="lg">Start free</Button></Link>
          <Link href="/pricing"><Button size="lg" variant="outline">View pricing</Button></Link>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <Card key={f.title}>
              <CardHeader>
                <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-md bg-muted text-primary">
                  <f.icon className="h-5 w-5" />
                </div>
                <CardTitle>{f.title}</CardTitle>
                <CardDescription>{f.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      <footer className="border-t border-border py-8 text-center text-sm text-muted-foreground">
        © 2026 SaaS Starter. Built with Next.js 14.
      </footer>
    </main>
  );
}
