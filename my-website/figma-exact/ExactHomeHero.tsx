import { useState } from "react";
import { imageUrl } from "@/assets/images";

const imgStartYourTripWithAirbnb = imageUrl("hero-beach-house")!;
const imgServiceIcon = imageUrl("figma-f0fb639d82ceba20ce7d44a2a66b17f65f1c347e")!;
const imgServiceIcon1 = imageUrl("figma-336951fbef7d550969fdc6d91c99b5a8776420dd")!;
const imgServiceIcon2 = imageUrl("figma-0da55eb851659c827a1f62f42c599f8ca0fef9d5")!;
const imgServiceIcon3 = imageUrl("figma-d56c9b11dab980d0c242ad99b484fe99b4b1afbb")!;
const imgServiceIcon4 = imageUrl("figma-8add91f8eb8ade3d7cf7991ab2c17d7b86dfe2ee")!;
const imgLine11 = imageUrl("figma-ace1efe41e9f6d48fc5471455b192722fcfb405f")!;
const imgGroup2 = imageUrl("figma-46c1e0240310272cfab4904f3c568057122436ed")!;

type ExactHomeHeroProps = {
  searchQuery: string;
  onSearchChange: (value: string) => void;
};

const serviceTabs = [
  { label: "All", icon: imgServiceIcon, imageClass: "h-[150%] left-[-31.3%] top-[-23.85%] w-[166.67%]" },
  { label: "Homes", icon: imgServiceIcon1, imageClass: "h-[150%] left-[-38.88%] top-[-21.67%] w-[166.67%]" },
  { label: "Hotels", icon: imgServiceIcon2, imageClass: "h-[150%] left-[-33.33%] top-[-25%] w-[166.67%]" },
  { label: "Expreience", icon: imgServiceIcon3, imageClass: "h-[150%] left-[-33.33%] top-[-25%] w-[166.67%]" },
  { label: "Services", icon: imgServiceIcon4, imageClass: "h-[150%] left-[-33.33%] top-[-25%] w-[166.67%]" },
] as const;

export default function ExactHomeHero({ searchQuery, onSearchChange }: ExactHomeHeroProps) {
  const [selectedService, setSelectedService] = useState(0);

  return (
    <div className="relative size-full" data-node-id="320:2748" data-name="Hero">
      <div className="absolute h-[426px] left-0 top-0 w-[1440px]" data-node-id="320:2749" data-name="Start Your Trip with Airbnb">
        <img alt="" className="absolute inset-0 max-w-none object-cover object-top pointer-events-none size-full" src={imgStartYourTripWithAirbnb} style={{ transform: "scale(1.03, 1.04)", transformOrigin: "top left" }} />
      </div>
      <div className="-translate-x-1/2 absolute content-stretch flex flex-col gap-[32px] items-start left-1/2 top-[80px] w-[1280px]" data-node-id="320:2750">
        <p className="[word-break:break-word] font-['SF_Pro:Semibold'] font-[590] leading-[normal] min-w-full relative shrink-0 text-[40px] text-white w-[min-content]" data-node-id="320:2751" style={{ fontVariationSettings: '"wdth" 100' }}>
          Start Your Trip with Airbnb
        </p>
        <div className="content-stretch flex gap-[80px] h-[92px] items-center relative shrink-0" data-node-id="320:2752" data-name="Tab group">
          {serviceTabs.map((tab, index) => {
            const isSelected = index === selectedService;
            return (
              <button
                aria-pressed={isSelected}
                className="content-stretch flex flex-col gap-[12px] items-center relative shrink-0 w-[60px]"
                data-name="Service tab"
                key={tab.label}
                onClick={() => setSelectedService(index)}
                data-service-index={index}
                type="button"
              >
                <span className="bg-white content-stretch flex items-center justify-center p-[6px] relative rounded-[12px] shrink-0 size-[62px]">
                  <span className={`relative shrink-0 size-[48px] rounded-[6px] ${isSelected ? "border-[#c72d65] border-[1.5px] border-solid" : ""}`}>
                    {isSelected && (
                      <span aria-hidden className="absolute inset-0 pointer-events-none rounded-[6px]">
                        <span className="absolute bg-[rgba(241,164,164,0.2)] inset-0 rounded-[6px]" />
                      </span>
                    )}
                    <span className={`absolute inset-0 ${isSelected ? "overflow-hidden rounded-[6px]" : "pointer-events-none"}`}>
                      <img alt="" className={`absolute max-w-none ${tab.imageClass}`} src={tab.icon} />
                    </span>
                  </span>
                </span>
                <span
                  className={`[word-break:break-word] leading-[1.25] relative shrink-0 text-[16px] text-center text-white whitespace-nowrap ${isSelected ? "font-['SF_Pro:Semibold'] font-[590]" : "font-['SF_Pro:Regular'] font-normal"}`}
                  data-service-label={tab.label}
                >
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>
        <div className="bg-white border border-[#d3d3d3] border-solid content-stretch flex gap-px h-[62px] items-center px-[6px] relative rounded-[500px] shrink-0 w-full" data-node-id="320:2758" data-name="Navigation">
          <div className="[word-break:break-word] bg-white content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start justify-center leading-[normal] min-w-px px-[24px] py-[14px] relative rounded-bl-[500px] rounded-tl-[500px] whitespace-nowrap" data-node-id="I320:2758;234:4346">
            <p className="font-['SF_Pro:Semibold'] font-[590] relative shrink-0 text-[#222] text-[12px]" style={{ fontVariationSettings: '"wdth" 100' }}>
              Where
            </p>
            <p className="font-['SF_Pro:Regular'] font-normal relative shrink-0 text-[#717171] text-[14px]" style={{ fontVariationSettings: '"wdth" 100' }}>
              {searchQuery || "Search destinations"}
            </p>
            <input
              aria-label="Search destinations"
              className="absolute inset-0 cursor-text opacity-0"
              onChange={(event) => onSearchChange(event.target.value)}
              type="search"
              value={searchQuery}
            />
          </div>
            <div className="flex h-[25px] items-center justify-center relative shrink-0 w-0" data-node-id="I320:2758;234:4349">
              <div className="flex-none rotate-90">
                <div className="h-0 relative w-[25px]">
                  <div className="absolute inset-[-1px_0_0_0]">
                    <img alt="" className="block max-w-none size-full" src={imgLine11} />
                  </div>
                </div>
              </div>
            </div>
            <div className="[word-break:break-word] bg-white content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start leading-[normal] min-w-px px-[24px] py-[14px] relative whitespace-nowrap" data-node-id="I320:2758;234:4333">
              <p className="font-['SF_Pro:Semibold'] font-[590] relative shrink-0 text-[#222] text-[12px]" data-node-id="I320:2758;234:4331" style={{ fontVariationSettings: '"wdth" 100' }}>
                Check-in
              </p>
              <p className="font-['SF_Pro:Regular'] font-normal relative shrink-0 text-[#717171] text-[14px]" data-node-id="I320:2758;234:4332" style={{ fontVariationSettings: '"wdth" 100' }}>
                Add dates
              </p>
            </div>
            <div className="flex h-[25px] items-center justify-center relative shrink-0 w-0" data-node-id="I320:2758;234:4341">
              <div className="flex-none rotate-90">
                <div className="h-0 relative w-[25px]">
                  <div className="absolute inset-[-1px_0_0_0]">
                    <img alt="" className="block max-w-none size-full" src={imgLine11} />
                  </div>
                </div>
              </div>
            </div>
            <div className="[word-break:break-word] bg-white content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start justify-center leading-[normal] min-w-px px-[24px] py-[14px] relative whitespace-nowrap" data-node-id="I320:2758;234:4334">
              <p className="font-['SF_Pro:Semibold'] font-[590] relative shrink-0 text-[#222] text-[12px]" data-node-id="I320:2758;234:4335" style={{ fontVariationSettings: '"wdth" 100' }}>
                Check-out
              </p>
              <p className="font-['SF_Pro:Regular'] font-normal relative shrink-0 text-[#717171] text-[14px]" data-node-id="I320:2758;234:4336" style={{ fontVariationSettings: '"wdth" 100' }}>
                Add dates
              </p>
            </div>
            <div className="flex h-[25px] items-center justify-center relative shrink-0 w-0" data-node-id="I320:2758;234:4345">
              <div className="flex-none rotate-90">
                <div className="h-0 relative w-[25px]">
                  <div className="absolute inset-[-1px_0_0_0]">
                    <img alt="" className="block max-w-none size-full" src={imgLine11} />
                  </div>
                </div>
              </div>
            </div>
            <div className="[word-break:break-word] bg-white content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start justify-center leading-[normal] min-w-px px-[24px] py-[14px] relative whitespace-nowrap" data-node-id="I320:2758;234:4342">
              <p className="font-['SF_Pro:Semibold'] font-[590] relative shrink-0 text-[#222] text-[12px]" data-node-id="I320:2758;234:4343" style={{ fontVariationSettings: '"wdth" 100' }}>
                Who
              </p>
              <p className="font-['SF_Pro:Regular'] font-normal relative shrink-0 text-[#717171] text-[14px]" data-node-id="I320:2758;234:4344" style={{ fontVariationSettings: '"wdth" 100' }}>
                Add guests
              </p>
            </div>
          <button aria-label="Search stays" className="relative shrink-0 size-[48px]" onClick={() => document.querySelector<HTMLInputElement>('input[aria-label="Search destinations"]')?.focus()} type="button">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup2} />
          </button>
        </div>
      </div>
    </div>
  );
}
