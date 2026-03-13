import {
  Building2,
  CircleDot,
  Compass,
  Home,
  Landmark,
  LayoutGrid,
} from "lucide-react";

import { cn } from "@/lib/utils";

import { TextAnimate } from "@/components/ui/text-animate";

interface Feature202Props {
  className?: string;
}

const Feature202 = ({ className }: Feature202Props) => {
  return (
    <section className={cn("py-32", className)}>
      <div className="container">
        <div className="mx-auto max-w-3xl text-center">
          <div className="text-xs text-muted-foreground md:text-sm">
            ARCHITECTURE
          </div>
          <TextAnimate as="h2" animation="slideUp" by="word" className="font-normal">
            Budujeme stabilní výnosové portfolio
          </TextAnimate>
          <p className="text-base text-muted-foreground md:text-lg">
            Development, Nájemní bydlení, Energetika a Retail Parky. Přineseme očekávaný výnos za každé situace na trhu.
          </p>
        </div>
        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          <a
            href="#"
            className="group relative isolate h-80 overflow-hidden rounded-2xl border border-border transition-transform duration-300 hover:-translate-y-0.5 lg:col-span-2"
          >
            <div className="absolute inset-0 -z-10 bg-linear-to-t from-primary to-transparent" />
            <img
              src="https://images.unsplash.com/photo-1647517649469-ba454dc72896?q=80&w=2021&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              alt="placeholder"
              className="absolute inset-0 -z-20 size-full rounded-2xl object-cover grayscale-100 transition-all duration-300 group-hover:grayscale-50"
            />
            <div className="flex h-full flex-col justify-between p-10">
              <span className="flex size-12 items-center justify-center rounded-xl border border-background/20 bg-background/15 backdrop-blur-sm">
                <Building2
                  className="size-5 text-background"
                  strokeWidth={1.5}
                />
              </span>
              <div>
                <h3 className="font-medium text-background">
                  Development
                </h3>
                <p className="mt-2 text-background/70">
                  Tvoříme nové byty a komerční prostory, které reagují na aktuální poptávku na realitním trhu.
                </p>
              </div>
            </div>
          </a>
          <a
            href="#"
            className="group relative isolate h-80 overflow-hidden rounded-2xl border border-border transition-transform duration-300 hover:-translate-y-0.5"
          >
            <div className="absolute inset-0 -z-10 bg-linear-to-t from-primary to-transparent" />
            <img
              src="https://images.unsplash.com/photo-1698516923132-b0236bc8f3ef?q=80&w=2022&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              alt="placeholder"
              className="absolute inset-0 -z-20 size-full rounded-2xl object-cover grayscale-100 transition-all duration-300 group-hover:grayscale-50"
            />
            <div className="flex h-full flex-col justify-between p-10">
              <span className="flex size-12 items-center justify-center rounded-xl border border-background/20 bg-background/15 backdrop-blur-sm">
                <Landmark
                  className="size-5 text-background"
                  strokeWidth={1.5}
                />
              </span>
              <div>
                <h3 className="font-medium text-background">Nájemní bydlení</h3>
                <p className="mt-2 text-background/70">
                  Provozujeme a stavíme moderní nájemní bydlení včetně sdílených komunitních prostor (coliving).
                </p>
              </div>
            </div>
          </a>
          <a
            href="#"
            className="group relative isolate h-80 overflow-hidden rounded-2xl border border-border transition-transform duration-300 hover:-translate-y-0.5"
          >
            <div className="absolute inset-0 -z-10 bg-linear-to-t from-primary to-transparent" />
            <img
              src="https://images.unsplash.com/photo-1586869871566-d8e41dd50318?q=80&w=1970&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              alt="placeholder"
              className="absolute inset-0 -z-20 size-full rounded-2xl object-cover grayscale-100 transition-all duration-300 group-hover:grayscale-50"
            />
            <div className="flex h-full flex-col justify-between p-10">
              <span className="flex size-12 items-center justify-center rounded-xl border border-background/20 bg-background/15 backdrop-blur-sm">
                <LayoutGrid
                  className="size-5 text-background"
                  strokeWidth={1.5}
                />
              </span>
              <div>
                <h3 className="font-medium text-background">
                  Energetika
                </h3>
                <p className="mt-2 text-background/70">
                  Sázíme na obnovitelné zdroje a udržitelnou budoucnost, díky našim projektům v energetice.
                </p>
              </div>
            </div>
          </a>
          <a
            href="#"
            className="group relative isolate h-80 overflow-hidden rounded-2xl border border-border transition-transform duration-300 hover:-translate-y-0.5 lg:col-span-2"
          >
            <div className="absolute inset-0 -z-10 bg-linear-to-t from-primary to-transparent" />
            <img
              src="https://images.unsplash.com/photo-1588742415209-69dbb64791b6?q=80&w=2014&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              alt="placeholder"
              className="absolute inset-0 -z-20 size-full rounded-2xl object-cover grayscale-100 transition-all duration-300 group-hover:grayscale-50"
            />
            <div className="flex h-full flex-col justify-between p-10">
              <span className="flex size-12 items-center justify-center rounded-xl border border-background/20 bg-background/15 backdrop-blur-sm">
                <Compass className="size-5 text-background" strokeWidth={1.5} />
              </span>
              <div>
                <h3 className="font-medium text-background">Retail parky</h3>
                <p className="mt-2 text-background/70">
                  Spravujeme diverzifikované projekty komerčního typu, abychom posílili a zajistili stabilní výnos fondu.
                </p>
              </div>
            </div>
          </a>
          <a
            href="#"
            className="group relative isolate h-80 overflow-hidden rounded-2xl border border-border transition-transform duration-300 hover:-translate-y-0.5 lg:col-span-2"
          >
            <div className="absolute inset-0 -z-10 bg-linear-to-t from-primary to-transparent" />
            <img
              src="https://images.unsplash.com/photo-1587278163304-99d65f6a58f0?q=80&w=1922&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              alt="placeholder"
              className="absolute inset-0 -z-20 size-full rounded-2xl object-cover grayscale-100 transition-all duration-300 group-hover:grayscale-50"
            />
            <div className="flex h-full flex-col justify-between p-10">
              <span className="flex size-12 items-center justify-center rounded-xl border border-background/20 bg-background/15 backdrop-blur-sm">
                <Home className="size-5 text-background" strokeWidth={1.5} />
              </span>
              <div>
                <h3 className="font-medium text-background">
                  Udržitelnost
                </h3>
                <p className="mt-2 text-background/70">
                  Zodpovědný přístup k životnímu prostředí promítáme do každé nové realizace i rekonstrukce.
                </p>
              </div>
            </div>
          </a>
          <a
            href="#"
            className="group relative isolate h-80 overflow-hidden rounded-2xl border border-border transition-transform duration-300 hover:-translate-y-0.5"
          >
            <div className="absolute inset-0 -z-10 bg-linear-to-t from-primary to-transparent" />
            <img
              src="https://images.unsplash.com/photo-1589100787575-fad1dcaa9d17?q=80&w=1953&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              alt="placeholder"
              className="absolute inset-0 -z-20 size-full rounded-2xl object-cover grayscale-100 transition-all duration-300 group-hover:grayscale-50"
            />
            <div className="flex h-full flex-col justify-between p-10">
              <span className="flex size-12 items-center justify-center rounded-xl border border-background/20 bg-background/15 backdrop-blur-sm">
                <CircleDot
                  className="size-5 text-background"
                  strokeWidth={1.5}
                />
              </span>
              <div>
                <h3 className="font-medium text-background">
                  Růst hodnoty
                </h3>
                <p className="mt-2 text-background/70">
                  Kontinuální zhodnocování Vašich finančních prostředků s ohledem na aktuální příležitosti i rizika na trhu.
                </p>
              </div>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
};

export { Feature202 };
