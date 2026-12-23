"use client";

import * as React from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Check } from "lucide-react";

const tiers = [
  { name: "Starter", price: "$0", period: "/mo", features: ["1 project", "Basic analytics", "Community support"] },
  { name: "Pro", price: "$29", period: "/mo", features: ["Unlimited projects", "Advanced analytics", "Priority support", "Custom domains"] },
  { name: "Enterprise", price: "Custom", period: "", features: ["SSO", "Dedicated infra", "SLA", "On-prem option"] },
];

export default function PricingPage() {
  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold tracking-tight">Pricing</h1>
        <p className="mt-2 text-muted-foreground">Simple, transparent pricing.</p>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        {tiers.map((t) => (
          <Card key={t.name}>
            <CardHeader>
              <CardTitle>{t.name}</CardTitle>
              <CardDescription>
                <span className="text-3xl font-bold text-foreground">{t.price}</span>
                <span className="text-muted-foreground">{t.period}</span>
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              {t.features.map((f) => (
                <div key={f} className="flex items-center gap-2 text-sm">
                  <Check className="h-4 w-4 text-primary" />
                  {f}
                </div>
              ))}
            </CardContent>
            <CardFooter>
              <Button className="w-full" variant={t.name === "Pro" ? "default" : "outline"}>
                {t.price === "Custom" ? "Contact sales" : "Get started"}
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
