"use client";

import {
  Building2,
  Building,
  Leaf,
  BarChart,
  ChevronRight,
  Menu,
  X,
} from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { cn } from "@/lib/utils";

const projects = [
  {
    title: "Development",
    description: "Stavíme místa pro život",
    href: "#",
    icon: Building2,
  },
  {
    title: "Nájemní bydlení",
    description: "Spolubydlení, které vás bude bavit",
    href: "#",
    icon: Building,
  },
  {
    title: "Energetika",
    description: "Věříme v udržitelnou budoucnost",
    href: "#",
    icon: Leaf,
  },
  {
    title: "Retail parky",
    description: "Budujeme stabilní výnosové portfolio",
    href: "#",
    icon: BarChart,
  },
];

interface Navbar3Props {
  className?: string;
}

const Navbar3 = ({ className }: Navbar3Props) => {
  const [open, setOpen] = useState(false);
  const [submenu, setSubmenu] = useState<"projects" | null>(null);

  return (
    <section className={cn("sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b", className)}>
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <NavigationMenu className="min-w-full [&>div:last-child]:left-1/2 [&>div:last-child]:-translate-x-1/2">
          <div className="flex w-full items-center justify-between py-4">
            {/* Logo */}
            <div className="flex shrink-0 items-center">
              {(!open || !submenu) && (
                <a href="/">
                  <img
                    src="/logo-spilberk.png"
                    alt="SPILBERK fond"
                    className="h-12 md:h-16 w-auto"
                  />
                </a>
              )}
            </div>

            {/* Desktop Navigation */}
            <NavigationMenuList className="hidden lg:flex">
              <NavigationMenuItem>
                <NavigationMenuLink href="#" className="group inline-flex h-10 w-max items-center justify-center rounded-md bg-transparent px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-accent/50 data-[state=open]:bg-accent/50">
                  O fondu
                </NavigationMenuLink>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuTrigger>Projekty</NavigationMenuTrigger>
                <NavigationMenuContent className="p-6">
                  <div className="flex w-[600px] justify-between gap-8">
                    <div className="flex-1">
                      <div className="mb-6 text-xs tracking-widest text-muted-foreground uppercase">
                        Klíčové oblasti
                      </div>
                      <div className="grid grid-cols-2 gap-6">
                        {projects.map((project, index) => (
                          <NavigationMenuLink
                            key={index}
                            href={project.href}
                            className="group block"
                          >
                            <div className="mb-3 flex size-10 items-center justify-center rounded-lg bg-muted group-hover:bg-accent">
                              <project.icon className="size-5" />
                            </div>
                            <div className="mb-1 text-base font-medium">
                              {project.title}
                            </div>
                            <div className="text-sm font-normal text-muted-foreground">
                              {project.description}
                            </div>
                          </NavigationMenuLink>
                        ))}
                      </div>
                    </div>
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuLink href="#" className="group inline-flex h-10 w-max items-center justify-center rounded-md bg-transparent px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-accent/50 data-[state=open]:bg-accent/50">
                  Aktuality
                </NavigationMenuLink>
              </NavigationMenuItem>
            </NavigationMenuList>

            <div className="hidden items-center gap-4 lg:flex">
              <Button variant="default" size="lg" className="rounded-full px-8 text-base font-medium">
                Kontakt
              </Button>
            </div>

            <div className="flex items-center gap-4 lg:hidden">
              <Button
                variant="outline"
                size="icon"
                aria-label="Main Menu"
                onClick={() => {
                  if (open) {
                    setOpen(false);
                    setSubmenu(null);
                  } else {
                    setOpen(true);
                  }
                }}
              >
                {!open && <Menu className="size-4" />}
                {open && <X className="size-4" />}
              </Button>
            </div>
          </div>

          {/* Mobile Menu */}
          {open && (
            <div className="fixed inset-0 top-[72px] flex h-[calc(100vh-72px)] w-full flex-col overflow-scroll border-t border-border bg-background lg:hidden">
              {!submenu ? (
                <div>
                  <a
                    href="#"
                    className="flex w-full items-center border-b border-border px-8 py-7"
                    onClick={() => { setOpen(false); }}
                  >
                    <span className="flex-1 font-medium">O fondu</span>
                  </a>
                  <button
                    type="button"
                    className="flex w-full items-center border-b border-border px-8 py-7 text-left"
                    onClick={() => setSubmenu("projects")}
                  >
                    <span className="flex-1 font-medium">Projekty</span>
                    <span className="shrink-0">
                      <ChevronRight className="size-4" />
                    </span>
                  </button>
                  <a
                    href="#"
                    className="flex w-full items-center border-b border-border px-8 py-7"
                    onClick={() => { setOpen(false); }}
                  >
                    <span className="flex-1 font-medium">Aktuality</span>
                  </a>
                  
                  <div className="px-8 mt-12 mb-8">
                    <Button variant="default" className="w-full rounded-full py-6 text-lg font-medium" size="lg">
                      Kontakt
                    </Button>
                  </div>
                </div>
              ) : (
                <div>
                  <button
                    type="button"
                    className="flex w-full items-center border-b border-border bg-muted/30 px-8 py-4 text-left font-medium"
                    onClick={() => setSubmenu(null)}
                  >
                    <ChevronRight className="size-4 mr-2 rotate-180" />
                    Zpět
                  </button>
                  
                  <div className="px-8 py-6 text-xs tracking-widest text-muted-foreground uppercase">
                    Klíčové oblasti
                  </div>
                  <div className="border-t border-border pb-16">
                    {projects.map((project, index) => (
                      <a
                        key={index}
                        href={project.href}
                        className="group flex w-full items-start gap-x-4 border-b border-border px-8 py-7 text-left hover:bg-accent"
                        onClick={() => { setOpen(false); setSubmenu(null); }}
                      >
                        <div className="shrink-0">
                          <project.icon className="size-6 text-muted-foreground group-hover:text-foreground" />
                        </div>
                        <div>
                          <div className="mb-1.5 text-base font-medium">{project.title}</div>
                          <div className="text-sm font-normal text-muted-foreground">
                            {project.description}
                          </div>
                        </div>
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </NavigationMenu>
      </div>
    </section>
  );
};

export { Navbar3 };
