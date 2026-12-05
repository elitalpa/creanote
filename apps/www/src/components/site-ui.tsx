// Site-styled wrappers around the stock shadcn/ui components.
// They keep the website's original sizing and spacing while components/ui stays
// identical to the shadcn registry, so `shadcn add --overwrite` can update it safely.
import type * as React from "react"
import { Badge as BadgeBase } from "@/components/ui/badge"
import { Button as ButtonBase } from "@/components/ui/button"
import {
  Card as CardBase,
  CardContent as CardContentBase,
  CardDescription,
  CardHeader as CardHeaderBase,
  CardTitle as CardTitleBase,
} from "@/components/ui/card"
import { cn } from "@/lib/utils"

const buttonSizes = {
  default: "h-10 px-4 py-2",
  sm: "h-9 px-3",
  lg: "h-11 px-8",
  icon: "h-10 w-10",
}

const buttonVariants = {
  default: "",
  secondary: "",
  link: "",
  outline: "shadow-none dark:bg-background dark:hover:bg-accent",
  ghost: "dark:hover:bg-accent",
}

type ButtonProps = Omit<
  React.ComponentProps<typeof ButtonBase>,
  "size" | "variant"
> & {
  size?: keyof typeof buttonSizes
  variant?: keyof typeof buttonVariants
}

function Button({
  className,
  size = "default",
  variant = "default",
  ...props
}: ButtonProps) {
  return (
    <ButtonBase
      // null disables the shadcn size variant so the site sizes apply cleanly
      size={null}
      variant={variant}
      className={cn(buttonSizes[size], buttonVariants[variant], className)}
      {...props}
    />
  )
}

function Badge({
  className,
  ...props
}: React.ComponentProps<typeof BadgeBase>) {
  return (
    <BadgeBase className={cn("px-2.5 font-semibold", className)} {...props} />
  )
}

function Card({ className, ...props }: React.ComponentProps<typeof CardBase>) {
  return (
    <CardBase
      className={cn("block rounded-lg py-0 shadow-xs", className)}
      {...props}
    />
  )
}

function CardHeader({
  className,
  ...props
}: React.ComponentProps<typeof CardHeaderBase>) {
  return (
    <CardHeaderBase
      className={cn("flex flex-col items-stretch gap-1.5 p-6", className)}
      {...props}
    />
  )
}

function CardTitle({
  className,
  ...props
}: React.ComponentProps<typeof CardTitleBase>) {
  return (
    <CardTitleBase
      className={cn("text-2xl leading-none tracking-tight", className)}
      {...props}
    />
  )
}

function CardContent({
  className,
  ...props
}: React.ComponentProps<typeof CardContentBase>) {
  return <CardContentBase className={cn("p-6 pt-0", className)} {...props} />
}

export {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
}
