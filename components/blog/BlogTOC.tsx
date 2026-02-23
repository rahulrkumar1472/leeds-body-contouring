import Link from "next/link";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function BlogTOC({ links }: { links: { label: string; href: string }[] }) {
  return (
    <Card className="sticky top-24">
      <CardHeader>
        <CardTitle className="text-base">Quick links</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2 text-sm">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="block rounded-md px-2 py-1 text-muted-foreground hover:bg-muted hover:text-foreground"
          >
            {link.label}
          </Link>
        ))}
      </CardContent>
    </Card>
  );
}
