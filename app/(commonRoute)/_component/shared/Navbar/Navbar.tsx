"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"; // Update this path if your Sheet components are located elsewhere, e.g. "@/components/Sheet"
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { Menu, Car, X } from "lucide-react";

// ─────────────────────────────────────────────
// Nav link config — edit here to add/remove links
// ─────────────────────────────────────────────
const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Cars", href: "/cars" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

// ─────────────────────────────────────────────
// Logo
// ─────────────────────────────────────────────
function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2 group select-none">
      <div className="flex items-center justify-center w-8 h-8 rounded-md bg-orange-500 group-hover:bg-orange-400 transition-colors">
        <Car className="w-4 h-4 text-white" strokeWidth={2.5} />
      </div>
      <span className="text-white font-semibold tracking-tight text-lg leading-none">
        Apollo{" "}
        <span className="text-orange-400 font-bold">Gears</span>
      </span>
    </Link>
  );
}

// ─────────────────────────────────────────────
// Desktop nav links
// ─────────────────────────────────────────────
function DesktopNav({ pathname }: { pathname: string }) {
  return (
    <NavigationMenu>
      <NavigationMenuList className="gap-1">
        {NAV_LINKS.map(({ label, href }) => {
          const isActive =
            href === "/" ? pathname === "/" : pathname.startsWith(href);
          return (
            <NavigationMenuItem key={href}>
              <NavigationMenuLink
                asChild
                className={cn(
                  navigationMenuTriggerStyle(),
                  "bg-transparent hover:bg-white/10 focus:bg-white/10 text-zinc-300 hover:text-white transition-colors text-sm font-medium",
                  isActive && "text-orange-400 bg-white/10"
                )}
              >
                <Link href={href}>{label}</Link>
              </NavigationMenuLink>
            </NavigationMenuItem>
          );
        })}
      </NavigationMenuList>
    </NavigationMenu>
  );
}

// ─────────────────────────────────────────────
// Auth buttons
// ─────────────────────────────────────────────
function AuthButtons({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <Button
        asChild
        variant="ghost"
        size="sm"
        className="text-zinc-300 hover:text-white hover:bg-white/10 font-medium"
      >
        <Link href="/login">Log in</Link>
      </Button>
      <Button
        asChild
        size="sm"
        className="bg-orange-500 hover:bg-orange-400 text-white font-semibold shadow-none border-0"
      >
        <Link href="/register">Register</Link>
      </Button>
    </div>
  );
}

// ─────────────────────────────────────────────
// Mobile drawer nav
// ─────────────────────────────────────────────
function MobileNav({ pathname }: { pathname: string }) {
  const [open, setOpen] = React.useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="text-zinc-300 hover:text-white hover:bg-white/10 md:hidden"
          aria-label="Open menu"
        >
          <Menu className="h-5 w-5" />
        </Button>
      </SheetTrigger>

      <SheetContent
        side="right"
        className="w-72 bg-zinc-950 border-l border-zinc-800 p-0"
      >
        {/* Drawer header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-zinc-800">
          <Logo />
          <Button
            variant="ghost"
            size="icon"
            className="text-zinc-400 hover:text-white hover:bg-white/10 -mr-1"
            onClick={() => setOpen(false)}
            aria-label="Close menu"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>

        {/* Nav links */}
        <nav className="flex flex-col px-3 py-4 gap-1">
          {NAV_LINKS.map(({ label, href }) => {
            const isActive =
              href === "/" ? pathname === "/" : pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className={cn(
                  "flex items-center px-3 py-2.5 rounded-md text-sm font-medium transition-colors",
                  isActive
                    ? "text-orange-400 bg-white/10"
                    : "text-zinc-300 hover:text-white hover:bg-white/10"
                )}
              >
                {label}
              </Link>
            );
          })}
        </nav>

        {/* Auth buttons in drawer */}
        <div className="px-5 pt-2 pb-6 border-t border-zinc-800 mt-auto flex flex-col gap-2">
          <Button
            asChild
            variant="outline"
            className="w-full border-zinc-700 text-zinc-200 hover:bg-white/10 hover:text-white bg-transparent"
          >
            <Link href="/login" onClick={() => setOpen(false)}>
              Log in
            </Link>
          </Button>
          <Button
            asChild
            className="w-full bg-orange-500 hover:bg-orange-400 text-white font-semibold"
          >
            <Link href="/register" onClick={() => setOpen(false)}>
              Register
            </Link>
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}

// ─────────────────────────────────────────────
// Main Navbar
// ─────────────────────────────────────────────
export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full bg-zinc-900/95 backdrop-blur-sm border-b border-zinc-800">
      <nav
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6"
        aria-label="Main navigation"
      >
        {/* Left — Logo */}
        <Logo />

        {/* Center — Desktop links */}
        <div className="hidden md:flex flex-1 justify-center">
          <DesktopNav pathname={pathname} />
        </div>

        {/* Right — Auth + mobile trigger */}
        <div className="flex items-center gap-2">
          <AuthButtons className="hidden md:flex" />
          <MobileNav pathname={pathname} />
        </div>
      </nav>
    </header>
  );
}