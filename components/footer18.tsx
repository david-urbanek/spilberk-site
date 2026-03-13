"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ArrowRight,
  ChevronDown,
  Cookie,
  Facebook,
  Github,
  Languages,
  Linkedin,
  Twitter,
} from "lucide-react";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Field, FieldLabel } from "@/components/ui/field";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";
interface LanguageOption {
  label: string;
  description: string;
  link: string;
}

interface CookiesOption {
  title: string;
  description: string;
  id: string;
}

interface PrivacyDialog {
  trigger: string;
  title: string;
  text: string;
}

interface LanguagesSelectProps {
  languages: Array<LanguageOption>;
}

const HOME_LINK = "https://shadcnblocks.com";
const LOGO =
  "https://deifkwefumgah.cloudfront.net/shadcnblocks/block/logos/shadcnblockscom-icon.svg";

const SOCIAL_LINKS = [
  {
    icon: Github,
    href: "#",
  },
  {
    icon: Linkedin,
    href: "#",
  },
  {
    icon: Facebook,
    href: "#",
  },
  {
    icon: Twitter,
    href: "#",
  },
];

const LANGUAGES: Array<LanguageOption> = [
  {
    label: "Čeština",
    description: "Čeština",
    link: "#",
  },
  {
    label: "English",
    description: "English (US)",
    link: "#",
  },
];

const COOKIES_OPTIONS: Array<CookiesOption> = [
  {
    id: "1",
    title: "Nezbytné cookies",
    description: "Nutné pro správné fungování webu. Vždy povoleno.",
  },
  {
    id: "2",
    title: "Funkční",
    description: "Ukládají vaše předvolby a zlepšují funkce webu.",
  },
  {
    id: "3",
    title: "Analytické",
    description: "Sledují využití webu pro jeho neustálé zlepšování.",
  },
  {
    id: "4",
    title: "Marketingové",
    description: "Povolují zobrazování relevantní reklamy.",
  },
];

const NAVIGATION = [
  {
    title: "O fondu",
    links: [
      { name: "Příběh fondu", href: "#" },
      { name: "Kariéra", href: "#" },
      { name: "Informace pro investory", href: "#" },
      { name: "Zprávy trhu", href: "#" },
      { name: "Dokumenty", href: "#" },
    ],
  },
  {
    title: "Projekty",
    links: [
      { name: "Development", href: "#" },
      { name: "Nájemní bydlení", href: "#" },
      { name: "Energetika", href: "#" },
      { name: "Retail Parky", href: "#" },
      { name: "Připravované projekty", href: "#" },
    ],
  },
  {
    title: "Klientská sekce",
    links: [
      { name: "Přihlášení do portálu", href: "#" },
      { name: "Nápověda k portálu", href: "#" },
      { name: "Formuláře ke stažení", href: "#" },
      { name: "Kalkulačky", href: "#" },
    ],
  },
  {
    title: "Právní a Compliance",
    links: [
      { name: "Ochrana osobních údajů", href: "#" },
      { name: "Zásady Cookies", href: "#" },
      { name: "Podmínky používání", href: "#" },
      { name: "AML/KYC infomace", href: "#" },
    ],
  },
];

const PRIVACY_DIALOG: PrivacyDialog = {
  trigger: "Ochrana soukromí",
  title:
    "Bezpečnost a nakládání s osobními údaji",
  text: `
    Ve SPILBERK fondu dbáme na maximální bezpečnost vašich údajů 
    a striktně se řídíme předpisy GDPR. Vaše soukromí je naší prioritou, 
    proto data nesdílíme se třetími stranami pro reklamní účely bez vašeho souhlasu.
  `,
};

const FormSchema = z.object({
  cookies: z.array(z.string()).refine((value) => value.some((item) => item), {
    message: "",
  }),
});

interface CookiesPanelProps {
  cookiesOptions: Array<CookiesOption>;
}
const CookiesPanel = ({ cookiesOptions }: CookiesPanelProps) => {
  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      cookies: ["1"],
    },
  });

  function onSubmit(data: z.infer<typeof FormSchema>) {
    console.log(data.cookies);
  }
  return (
    <Drawer>
      <DrawerTrigger asChild>
        <Button variant="outline">
          <Cookie className="size-4" />
          Nastavení Cookies
        </Button>
      </DrawerTrigger>
      <DrawerContent>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="container overflow-auto pb-4"
        >
          <DrawerHeader>
            <div className="flex w-full flex-col items-start justify-between gap-4 md:flex-row md:items-center">
              <DrawerTitle className="text-sm leading-normal font-normal">
                Na našem webu používáme cookies k vylepšení prohlížení. Pro více detailů si přečtěte{" "}
                <Button
                  variant="link"
                  className="px-0 text-sm leading-normal font-normal underline"
                >
                  Zásady Cookies
                </Button>{" "}
                .
              </DrawerTitle>
              <DrawerClose asChild className="w-full md:w-fit">
                <Button type="submit">Uložit</Button>
              </DrawerClose>
            </div>
          </DrawerHeader>
          <Controller
            control={form.control}
            name="cookies"
            render={({ field }) => (
              <Field className="grid gap-5 pt-4 lg:grid-cols-4">
                {cookiesOptions.map((opt) => (
                  <Field
                    key={opt.id}
                    className="flex w-full items-start justify-between rounded-xl border bg-background p-3"
                  >
                    <FieldLabel className="flex w-full flex-col gap-1">
                      <p className="text-sm leading-normal font-medium text-foreground">
                        {opt.title}
                      </p>
                      <p className="text-sm leading-normal text-muted-foreground">
                        {opt.description}
                      </p>
                    </FieldLabel>
                    <Switch
                      checked={field.value?.includes(opt.id)}
                      disabled={opt.id == "1"}
                      onCheckedChange={(checked) => {
                        return checked
                          ? field.onChange([...field.value, opt.id])
                          : field.onChange(
                              field.value?.filter((value) => value !== opt.id),
                            );
                      }}
                    />
                  </Field>
                ))}
              </Field>
            )}
          />
        </form>
      </DrawerContent>
    </Drawer>
  );
};

const LanguagesSelect = ({ languages }: LanguagesSelectProps) => {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">
          <Languages />
          Čeština
          <ChevronDown />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" align="start">
        {languages.map((lang, i) => (
          <DropdownMenuItem asChild key={`footer-lang-${i}`}>
            <a
              href={lang.link}
              className="flex cursor-pointer flex-col items-start rounded-md px-4 py-2"
            >
              <div className="text-base leading-normal text-foreground">
                {lang.label}
              </div>
              <div className="text-sm leading-normal text-muted-foreground">
                {lang.description}
              </div>
            </a>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

const PrivacyDialog = ({ trigger, title, text }: PrivacyDialog) => {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">{trigger}</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[26.5625rem]">
        <DialogHeader>
          <DialogTitle className="leading-normal">{title}</DialogTitle>
          <DialogDescription className="leading-normal">
            {text}
          </DialogDescription>
        </DialogHeader>
        <DialogClose asChild>
          <Button variant="outline">Okay</Button>
        </DialogClose>
      </DialogContent>
    </Dialog>
  );
};

interface Footer18Props {
  className?: string;
}

const Footer18 = ({ className }: Footer18Props) => {
  return (
    <section className={cn("py-20", className)}>
      <footer className="container mx-auto">
        <nav className="flex flex-col gap-[2.25rem] lg:flex-row justify-center lg:items-center">
          <div className="flex w-full flex-col gap-9 lg:w-1/4">
            {/* Logo */}
            <a href={HOME_LINK} className="flex justify-center lg:justify-start">
              <img
                src={LOGO}
                alt="Shadcnblocks"
                title="Shadcnblocks"
                className="h-11"
              />
            </a>
            <div className="flex w-full flex-col gap-6">
              <ul className="flex w-full items-center gap-0.5">
                {SOCIAL_LINKS.map((link, i) => (
                  <li key={`social-link-${i}`}>
                    <Button size="icon" className="size-8" variant="ghost">
                      <link.icon className="size-4.5" />
                    </Button>
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex flex-col items-start gap-2">
                <CookiesPanel cookiesOptions={COOKIES_OPTIONS} />
                <LanguagesSelect languages={LANGUAGES} />
                <PrivacyDialog {...PRIVACY_DIALOG} />
              </div>
            </div>
          </div>
          <div className="grid w-full grid-cols-2 gap-6 lg:grid-cols-4">
            {NAVIGATION.map((section) => (
              <ul
                key={`${section.title}`}
                className="flex flex-col items-start gap-[.4rem]"
              >
                <li>
                  <p className="text-[0.9375rem] leading-normal font-semibold text-foreground">
                    {section.title}
                  </p>
                </li>
                {section.links.map((link) => (
                  <li key={`${section.title}-${link.name}`}>
                    <a
                      href={link.href}
                      className="text-[0.9375rem] leading-normal text-muted-foreground hover:underline"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </nav>
        <div className="mt-8 flex items-center justify-between gap-4">
          <div className="flex items-center justify-between gap-4">
            <p className="text-sm leading-normal font-medium text-foreground">
              © 2026 SPILBERK fond a.s. Všechna práva vyhrazena.
            </p>
          </div>
          <Button variant="link" className="hidden!">
            Explore more
          </Button>
        </div>
      </footer>
    </section>
  );
};

export { Footer18 };
