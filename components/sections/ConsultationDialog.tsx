"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from "@/components/ui/dialog";

export function ConsultationDialog() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">What to expect at first visit</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Consultation-first process</DialogTitle>
          <DialogDescription>
            Your first visit focuses on suitability, treatment planning and practical timelines.
          </DialogDescription>
        </DialogHeader>
        <ul className="list-disc space-y-2 pl-5 text-sm text-muted-foreground">
          <li>Goal review and treatment-area assessment</li>
          <li>Options explained with realistic expectations</li>
          <li>Session planning and aftercare guidance</li>
          <li>Clear quote based on your personalised route</li>
        </ul>
      </DialogContent>
    </Dialog>
  );
}
