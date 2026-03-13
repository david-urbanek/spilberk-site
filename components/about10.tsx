import { ArrowUpRight } from "lucide-react";

import { cn } from "@/lib/utils";

const profile = {
  title: "SPILBERK fond",
  subtitle: "Budujeme stabilní výnosové portfolio",
  bio: `Naším dlouhodobým cílem je vybudovat stabilní, široce diverzifikované portfolio, přinášející očekávaný výnos za každé situace na trhu.`,
  vision: `Investiční strategií fondu je vytvoření odolného, zdravě diverzifikovaného portfolia v oblastech Developmentu, Nájemního bydlení, Energetiky a Retail Parků a využití jejich vzájemné synergie, s maximálním důrazem na co největší eliminaci rizik pro naše investory.`,
  outro: `Přidejte se k investorům, kteří sází na skutečné hodnoty. Stavíme místa pro život a myslíme na udržitelnou budoucnost.`,
  team: [
    { id: "01", item: "Development", type: "Nové a moderní projekty" },
    { id: "02", item: "Nájemní bydlení", type: "Spolubydlení, které vás bude bavit" },
    { id: "03", item: "Energetika", type: "Věříme v udržitelnou budoucnost" },
    { id: "04", item: "Retail parky", type: "Diverzifikace příjmů" },
  ],
};

import { TextAnimate } from "@/components/ui/text-animate";

interface About10Props {
  className?: string;
}

const About10 = ({ className }: About10Props) => {
  return (
    <section className={cn("py-32", className)}>
      <div className="container">
        <div className="flex flex-col-reverse gap-5 md:flex-row md:gap-12">
          <div className="w-full md:w-1/3 md:pr-4">
            <div className="sticky top-20 md:p-6">
              <div className="mb-8">
                <div className="mb-6 flex items-center gap-4">
                  <img
                    src="https://deifkwefumgah.cloudfront.net/shadcnblocks/block/photos/futuristic-device-design-qcufu.png"
                    alt="SaaS Startup Team"
                    className="h-16 w-16 rounded-lg object-cover"
                  />
                  <div>
                    <h3 className="font-semibold">{profile.title}</h3>
                    <p className="text-sm text-muted-foreground">
                      {profile.subtitle}
                    </p>
                  </div>
                </div>
              </div>

              <nav>
                <div className="py-4">
                  <div className="group flex p-0 text-start text-xl font-medium hover:bg-transparent sm:text-2xl">
                    <span className="border-b-2 border-border pb-0.5 transition-colors">
                      Contact Us
                    </span>
                    <ArrowUpRight className="ml-1 h-6 w-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              </nav>
            </div>
          </div>

          <div className="w-full md:w-2/3 md:p-6">
            <div className="max-w-4xl">
              <TextAnimate as="h2" animation="slideUp" by="word" className="font-normal">O nás</TextAnimate>

              <div className="space-y-12">
                <p className="w-full text-2xl leading-[36px] font-medium md:max-w-2xl">
                  {profile.bio}
                </p>

                <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
                  <h2 className="text-2xl font-medium">Core Philosophy</h2>
                  <p className="leading-relaxed">{profile.vision}</p>
                </div>

                <div className="my-12">
                  <img
                    src="https://deifkwefumgah.cloudfront.net/shadcnblocks/block/lummi/bw12.jpeg"
                    alt="SaaS startup office"
                    className="rounded-2xl object-cover"
                  />
                </div>

                <div className="mt-16">
                  <p className="leading-relaxed">{profile.outro}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export { About10 };
