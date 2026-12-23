"use client";

import * as React from "react";
import { useAuth } from "@/components/auth-provider";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { Input } from "@/components/ui/Input";
import { useRequireAuth } from "@/hooks/use-require-auth";

export default function DashboardPage() {
  const auth = useRequireAuth();
  const { user } = useAuth();
  const [open, setOpen] = React.useState(false);
  const [email, setEmail] = React.useState("");

  if (!auth || !user) return <div className="p-6">Loading...</div>;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Welcome back, {user.name}</h1>
        <p className="text-muted-foreground">Manage your account from the sidebar.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <Card>
          <CardHeader><CardTitle>Projects</CardTitle></CardHeader>
          <CardContent><p className="text-4xl font-bold">12</p></CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Active members</CardTitle></CardHeader>
          <CardContent><p className="text-4xl font-bold">48</p></CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Storage used</CardTitle></CardHeader>
          <CardContent><p className="text-4xl font-bold">73%</p></CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Quick actions</CardTitle>
          <CardDescription>Open a modal to demo the reusable component.</CardDescription>
        </CardHeader>
        <CardContent className="flex gap-2">
          <Button onClick={() => setOpen(true)}>Open modal</Button>
        </CardContent>
      </Card>

      <Modal open={open} onOpenChange={setOpen} title="Add item" description="This is a reusable Modal component.">
        <Input label="Name" value={email} onChange={(e) => setEmail(e.target.value)} />
        <Button onClick={() => { setOpen(false); setEmail(""); }}>Confirm</Button>
      </Modal>
    </div>
  );
}
