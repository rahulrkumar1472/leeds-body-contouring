import Link from "next/link";
import { Layers3 } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import type { BlogPostSummary } from "@/lib/types";

type BlogCardProps = {
  post: BlogPostSummary;
};

function clusterLabel(cluster: string) {
  if (cluster === "location-intent-leeds") {
    return "Leeds Areas";
  }

  return cluster
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ")
    .replace("Cryolipolysis", "Cryolipolysis");
}

export function BlogCard({ post }: BlogCardProps) {
  return (
    <Card className="premium-card flex h-full flex-col">
      <CardHeader className="pb-4">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="outline" className="w-fit rounded-full border-primary/20 bg-primary/5 text-primary">
            {post.primaryKeyword}
          </Badge>
          <Badge variant="secondary" className="w-fit rounded-full border border-border/60 bg-muted/75 text-foreground/80">
            <Layers3 className="mr-1 h-3.5 w-3.5" aria-hidden="true" />
            {clusterLabel(post.cluster)}
          </Badge>
        </div>
        <CardTitle className="mt-3 text-xl leading-tight tracking-tight text-foreground">
          <Link href={`/blog/${post.slug}`} className="hover:text-primary">
            {post.title}
          </Link>
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-1 text-sm leading-relaxed text-muted-foreground">
        {post.description}
      </CardContent>
      <CardFooter className="justify-between border-t border-border/60 pt-4 text-xs text-muted-foreground">
        <span>{new Date(post.date).toLocaleDateString("en-GB")}</span>
        <span>{post.readingTime}</span>
      </CardFooter>
    </Card>
  );
}
