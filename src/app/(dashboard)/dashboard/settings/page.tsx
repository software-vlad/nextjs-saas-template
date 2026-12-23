"use client";

import * as React from "react";
import { useRequireAuth } from "@/hooks/use-require-auth";
import { useAuth } from "@/components/auth-provider";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

export default function SettingsPage() {
  const auth = useRequireAuth();
  const { user } = useAuth();
  const [name, setName] = React.useState(user?.name ?? "");
  const [email, setEmail] = React.useState(user?.email ?? "");
  const [saved, setSaved] = React.useState(false);

  if (!auth || !user) return <div className="p-6">Loading...</div>;

  return (
    <div className="max-w-xl space-y-6">
      <h1 className="text-3xl font-bold tracking-tight">Settings</h1>

      <Card>
        <CardHeader><CardTitle>Profile</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <Input label="Name" value={name} onChange={(e) => setName(e.target.value)} />
          <Input label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          <div className="flex items-center gap-4">
            <Button
              onClick={() => setSaved(true)}
              disabled={saved}
            >
              {saved ? "Saved" : "Save changes"}
            </Button>
            {saved && <span className="text-sm text-muted-foreground">Profile updated.</span>}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
