"use client"

import { Award, FileText, Phone, Users, XCircle } from "lucide-react"

import type { Status } from "@/lib/types"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"

const statusConfig: Record<
  Status,
  { icon: React.ElementType; className: string }
> = {
  Applied: {
    icon: FileText,
    className: "border-secondary bg-secondary/70 text-secondary-foreground hover:bg-secondary/70",
  },
  "Phone Screen": {
    icon: Phone,
    className: "border-primary/50 bg-primary/20 text-primary-foreground hover:bg-primary/20",
  },
  Interview: {
    icon: Users,
    className: "border-primary/80 bg-primary/70 text-primary-foreground hover:bg-primary/70",
  },
  Offer: {
    icon: Award,
    className: "border-accent bg-accent/90 text-accent-foreground hover:bg-accent/90",
  },
  Rejected: {
    icon: XCircle,
    className: "border-destructive bg-destructive/80 text-destructive-foreground hover:bg-destructive/80",
  },
}

export function StatusBadge({ status }: { status: Status }) {
  const config = statusConfig[status]
  const Icon = config.icon

  return (
    <Badge
      variant="outline"
      className={cn("gap-1.5 whitespace-nowrap pl-2 font-semibold", config.className)}
    >
      <Icon className="h-3.5 w-3.5" />
      <span>{status}</span>
    </Badge>
  )
}
