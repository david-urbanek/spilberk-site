"use client";

import NumberFlow from "@number-flow/react";
import { motion } from "framer-motion";
import { useRef, useState } from "react";

import { cn } from "@/lib/utils";

import { TextAnimate } from "@/components/ui/text-animate";

interface Stats15Props {
  className?: string;
}

const Stats15 = ({ className }: Stats15Props) => {
  const ref = useRef(null);
  const IllustrationRef = useRef(null);
  const [selectedYear, setSelectedYear] = useState(2021);

  const Stats = {
    2021: {
      TotalUsers: 50,
      CompanyGrowth: 7.5,
      NewCustomers: 2,
      BigCorpClients: 150,
      PathHeight: 0,
    },
    2022: {
      TotalUsers: 150,
      CompanyGrowth: 8.2,
      NewCustomers: 4,
      BigCorpClients: 350,
      PathHeight: 55,
    },
    2023: {
      TotalUsers: 300,
      CompanyGrowth: 8.5,
      NewCustomers: 6,
      BigCorpClients: 750,
      PathHeight: 105,
    },
    2024: {
      TotalUsers: 500,
      CompanyGrowth: 9.1,
      NewCustomers: 12,
      BigCorpClients: 1200,
      PathHeight: 160,
    },
  };

  const years = Object.keys(Stats).map(Number);

  return (
    <section className={cn("py-32", className)}>
      <div className="container flex flex-col md:flex-row">
        <div className="z-10 md:flex-1">
          <TextAnimate
            as="h2"
            animation="slideUp"
            by="word"
            className="font-normal"
          >
            Portfolio v číslech
          </TextAnimate>
          <p className="mt-4 max-w-xl text-muted-foreground/80 text-lg">
            Jsme dynamicky se rozvíjející fond. Růst našeho portfolia dokládá
            správně zvolenou strategii a důvěru našich investorů.
          </p>
          <div
            ref={ref}
            className="mt-12 flex max-w-3xl flex-col items-end bg-background md:mt-32 xl:bg-transparent"
          >
            <div className="mt-auto mb-10 grid w-full grid-cols-2 gap-4 md:grid-cols-4">
              <div className="w-full text-left">
                <h2 className="text-4xl font-medium lg:text-5xl border-none mb-0 mt-0 !font-sans tracking-normal">
                  <NumberFlow
                    value={Stats[selectedYear as keyof typeof Stats].TotalUsers}
                    suffix="+"
                  />
                </h2>
                <p className="text-sm whitespace-pre text-muted-foreground/70">
                  {" "}
                  Investoři{" "}
                </p>
              </div>
              <div className="w-full text-left">
                <h2 className="text-4xl font-medium lg:text-5xl border-none mb-0 mt-0 !font-sans tracking-normal">
                  <NumberFlow
                    value={
                      Stats[selectedYear as keyof typeof Stats].CompanyGrowth
                    }
                    suffix=" %"
                  />
                </h2>
                <p className="text-sm whitespace-pre text-muted-foreground/70">
                  {" "}
                  Cílený výnos{" "}
                </p>
              </div>
              <div className="w-full text-left">
                <h2 className="text-4xl font-medium lg:text-5xl border-none mb-0 mt-0 !font-sans tracking-normal">
                  <NumberFlow
                    value={
                      Stats[selectedYear as keyof typeof Stats].NewCustomers
                    }
                  />
                </h2>
                <p className="text-sm whitespace-pre text-muted-foreground/70">
                  {" "}
                  Aktivní projekty{" "}
                </p>
              </div>
              <div ref={IllustrationRef} className="w-full text-left">
                <h2 className="text-4xl font-medium lg:text-5xl border-none mb-0 mt-0 !font-sans tracking-normal">
                  <NumberFlow
                    value={
                      Stats[selectedYear as keyof typeof Stats].BigCorpClients
                    }
                    prefix="~"
                    suffix=" mil"
                  />
                </h2>
                <p className="text-sm whitespace-pre text-muted-foreground/70">
                  {" "}
                  Objem aktiv (CZK){" "}
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="relative flex w-fit flex-row flex-wrap gap-2 md:mt-42 md:flex-col">
          {years.map((year) => (
            <div key={year} className="group">
              <button
                onClick={() => setSelectedYear(year)}
                className={`relative rounded-full px-4 py-1 text-sm transition-all ease-out ${
                  selectedYear === year
                    ? "bg-primary text-primary-foreground md:-translate-x-8"
                    : "bg-muted/70 group-hover:-translate-x-4 group-hover:bg-muted"
                }`}
              >
                {year} - {year + 1}
              </button>
            </div>
          ))}
          <LinkIllustration
            className="absolute bottom-9 -left-14 hidden -translate-x-full -translate-y-full text-blue-900 md:block"
            PathHeight={Stats[selectedYear as keyof typeof Stats].PathHeight}
          />
        </div>
      </div>
    </section>
  );
};

export { Stats15 };

const LinkIllustration = ({ className = "", PathHeight = 0 }) => {
  return (
    <svg
      width="280"
      height="124"
      viewBox="0 0 412 178"
      overflow="visible"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <motion.path
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1 }}
        key={PathHeight}
        d={`M408.308 ${PathHeight}H294L114.965 274H1`}
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <motion.path
        d={`M408.308 ${PathHeight}H294L114.965 274H1`}
        stroke="black"
        strokeWidth="1.5"
        opacity="0.1"
      />
      <circle cx="408.309" cy={PathHeight} r="5" fill="currentColor" />
      <circle cx="2" cy="274" r="5" fill="currentColor" />
    </svg>
  );
};
