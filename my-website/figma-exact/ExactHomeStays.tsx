import { useState } from "react";
import { imageUrl } from "@/assets/images";

const imgHeart = imageUrl("figma-92f9067e4b243ab6132ef22066ea9c990ad650fe")!;
const imgStar1 = imageUrl("figma-e59de0ebd7be46e0c7e8b0dc2c0d45312756d110")!;
const imgGroup1 = imageUrl("figma-d94e146fbd38cbce2c9ef4ee4cedd3c2312fb957")!;
const stayImages = [
  imageUrl("stay-card-10")!,
  imageUrl("stay-card-01")!,
  imageUrl("stay-card-02")!,
  imageUrl("stay-card-03")!,
  imageUrl("stay-card-04")!,
  imageUrl("stay-card-05")!,
  imageUrl("stay-card-06")!,
  imageUrl("stay-card-01")!,
  imageUrl("stay-card-07")!,
  imageUrl("stay-card-02")!,
  imageUrl("stay-card-08")!,
  imageUrl("stay-card-09")!,
];

type CardProps = {
  className?: string;
  cardType?: "Default Card";
  favorite: boolean;
  index: number;
  image: string;
  onToggleFavorite: () => void;
  visible: boolean;
};

function Card({ className, favorite, image, index, onToggleFavorite, visible }: CardProps) {
  return (
    <article className={`${className || "h-[387px] relative w-[303px]"} ${visible ? "" : "invisible"}`} data-node-id="320:2536">
      <a aria-label={`View Groveland, California stay ${index + 1}`} className="absolute inset-0 z-20" href="/listing" />
      <div className="absolute h-[287px] left-0 overflow-clip rounded-[12px] top-0 w-full" data-node-id="320:2537" data-name="image">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={image} />
      </div>
      <button
        aria-label={`${favorite ? "Remove" : "Add"} stay ${index + 1} ${favorite ? "from" : "to"} favorites`}
        aria-pressed={favorite}
        className="absolute left-[263px] size-[24px] top-[16px] z-30"
        data-name="heart"
        onClick={onToggleFavorite}
        type="button"
      >
        <img
          alt=""
          className="absolute block inset-0 max-w-none size-full"
          src={imgHeart}
          style={favorite ? { filter: "brightness(0) saturate(100%) invert(18%) sepia(88%) saturate(3043%) hue-rotate(325deg) brightness(87%) contrast(94%)" } : undefined}
        />
      </button>
      <div className="absolute content-stretch flex flex-col gap-[8px] items-start left-0 top-[303px]" data-node-id="320:2540" data-name="Location / Dates">
        <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start leading-[normal] relative shrink-0 text-[14px] whitespace-nowrap" data-node-id="320:2541" data-name="Info">
          <p className="font-['SF_Pro:Semibold'] font-[590] relative shrink-0 text-[#222]" data-node-id="320:2542" style={{ fontVariationSettings: '"wdth" 100' }}>
            Groveland, California
          </p>
          <p className="font-['SF_Pro:Regular'] font-normal relative shrink-0 text-[#5e5e5e]" data-node-id="320:2543" style={{ fontVariationSettings: '"wdth" 100' }}>
            Yosemite National Park
          </p>
          <p className="font-['SF_Pro:Regular'] font-normal relative shrink-0 text-[#5e5e5e]" data-node-id="320:2544" style={{ fontVariationSettings: '"wdth" 100' }}>
            Oct 23 - 28
          </p>
        </div>
        <div className="content-stretch flex items-center relative shrink-0" data-node-id="320:2545" data-name="price">
          <p className="[word-break:break-word] font-['SF_Pro:Regular'] font-normal leading-[0] relative shrink-0 text-[#222] text-[0px] whitespace-nowrap" data-node-id="320:2546" style={{ fontVariationSettings: '"wdth" 100' }}>
            <span className="font-['SF_Pro:Semibold'] font-[590] leading-[normal] text-[14px]" style={{ fontVariationSettings: '"wdth" 100' }}>
              $289
            </span>
            <span className="leading-[normal] text-[14px]">{` night`}</span>
          </p>
        </div>
      </div>
      <div className="absolute content-stretch flex gap-[4px] items-center justify-end left-[255px] top-[303px]" data-node-id="320:2547" data-name="star / price">
        <div className="relative shrink-0 size-[16px]" data-node-id="320:2548">
          <div className="absolute inset-[4.19%_6.28%_12.34%_6.28%]">
            <img alt="" className="block max-w-none size-full" src={imgStar1} />
          </div>
        </div>
        <p className="[word-break:break-word] font-['SF_Pro:Regular'] font-normal leading-[normal] relative shrink-0 text-[#222] text-[14px] whitespace-nowrap" data-node-id="320:2549" style={{ fontVariationSettings: '"wdth" 100' }}>
          4.91
        </p>
      </div>
      <div className="absolute h-[6px] left-[127px] top-[273px] w-[49px]" data-node-id="320:2550" data-name="ellipses">
        <div className="absolute h-[6px] left-0 top-0 w-[49px]" data-node-id="320:2551">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup1} />
        </div>
      </div>
    </article>
  );
}

type ExactHomeStaysProps = {
  searchQuery: string;
};

const stayTypes = ["Hotels", "Motel", "Guesthouse", "Resort"] as const;

export default function ExactHomeStays({ searchQuery }: ExactHomeStaysProps) {
  const [selectedType, setSelectedType] = useState<(typeof stayTypes)[number]>("Hotels");
  const [favorites, setFavorites] = useState<ReadonlySet<number>>(new Set());
  const query = searchQuery.trim().toLowerCase();
  const visible = query.length === 0 || "groveland, california yosemite national park".includes(query);

  const toggleFavorite = (index: number) => {
    setFavorites((current) => {
      const next = new Set(current);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  };

  const cardRows = [
    [0, 1, 2, 3],
    [4, 5, 6, 7],
    [8, 9, 10, 11],
  ] as const;

  return (
    <div className="content-stretch flex flex-col gap-[29px] items-start relative size-full" data-node-id="320:2759" data-name="Stay in seoul selection">
      <p className="[word-break:break-word] font-['SF_Pro:Semibold'] font-[590] leading-[normal] relative shrink-0 text-[22px] text-black w-full" data-node-id="320:2760" style={{ fontVariationSettings: '"wdth" 100' }}>
        Stay in Seoul
      </p>
      <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0 w-full" data-node-id="320:2761" data-name="Room selection">
        <div className="content-stretch flex gap-[20px] items-center relative shrink-0" data-node-id="320:2762" data-name="Tab group">
          {stayTypes.map((type, index) => {
            const selected = type === selectedType;
            return (
              <button
                aria-pressed={selected}
                className={`content-stretch flex h-[40px] items-center justify-center px-[20px] py-[10px] relative rounded-[50px] shrink-0 ${selected ? "bg-[#222] border border-[#222] border-solid" : "bg-white border border-[#ddd] border-solid"}`}
                data-name="Chips"
                data-node-id={`320:${2763 + index}`}
                key={type}
                onClick={() => setSelectedType(type)}
                type="button"
              >
                <span className={`[word-break:break-word] font-['SF_Pro:Regular'] font-normal leading-[normal] relative shrink-0 text-[14px] whitespace-nowrap ${selected ? "text-white" : "text-[#222]"}`} style={{ fontVariationSettings: '"wdth" 100' }}>
                  {type}
                </span>
              </button>
            );
          })}
          {!visible && (
            <p aria-live="polite" className="font-['SF_Pro:Regular'] font-normal text-[#5e5e5e] text-[14px]" role="status">
              No stays found.
            </p>
          )}
        </div>
        <div className="content-stretch flex flex-col gap-[40px] items-start relative shrink-0 w-full" data-node-id="320:2767" data-name="Card Group">
          {cardRows.map((row, rowIndex) => (
            <div className="content-stretch flex gap-[22px] items-center relative shrink-0 w-full" data-node-id={`320:${2768 + rowIndex * 5}`} key={rowIndex}>
              {row.map((cardIndex) => (
                <Card
                  className="flex-[1_0_0] h-[387px] min-w-px relative"
                  favorite={favorites.has(cardIndex)}
                  index={cardIndex}
                  image={stayImages[cardIndex] ?? stayImages[0]!}
                  key={cardIndex}
                  onToggleFavorite={() => toggleFavorite(cardIndex)}
                  visible={visible}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
