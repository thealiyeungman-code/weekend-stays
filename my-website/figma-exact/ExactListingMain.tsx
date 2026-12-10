import { imageUrl } from "@/assets/images";

const imgLine16 = imageUrl("figma-a9f4770a74be2f9e4dfcd0fefcc87093fd747dbb")!;
const imgStar1 = imageUrl("figma-e59de0ebd7be46e0c7e8b0dc2c0d45312756d110")!;
const imgEllipse16 = imageUrl("figma-628f88e83982ee923db41a41f78476ecd85316d4")!;
const imgRectangle2 = imageUrl("figma-26907be4d03d1578e463680894709400e3c96f40")!;
const imgLine17 = imageUrl("figma-5dfcdc139c37bb6707dcd8bf1f9f7529e95a3eb0")!;
const imgHeart = imageUrl("figma-92f9067e4b243ab6132ef22066ea9c990ad650fe")!;
const imgGroup1 = imageUrl("figma-d94e146fbd38cbce2c9ef4ee4cedd3c2312fb957")!;
const imgImage = imageUrl("figma-9cabfdf2508af3d1b5326dd708a056ac76343a7b")!;
const imgImage1 = imageUrl("figma-81774c96460ab1b645a0785412a50d6d41c66608")!;
const imgDetails = imageUrl("figma-8426d12224fa6b5decb0e253ff3938f7974684cd")!;
const imgDetails1 = imageUrl("figma-f2e6e5872038fb629b4ed2c869700c8b9b449aec")!;
const imgDetailsKitchen = imageUrl("figma-2b6bc8d141a02396d456d09a191d02816edfc8ee")!;
const imgDetailsCleanliness = imageUrl("figma-3c3fef3ad7e2d571815f0773450c78d4f3237607")!;
const imgDetails2 = imageUrl("figma-32d1d9a511e5c7a3d758fed9ca52a89905e59078")!;
const imgImageBedroom11QueenSizedBed = imageUrl("figma-b7fbc00c55832b82fdc9166d9d5056b1fccdf7b5")!;
const imgImageBedroom2 = imageUrl("figma-a70cda4e75b1d076c3c521ade34a55471f9cebd2")!;
const imgContainer = imageUrl("figma-10f5771af5b12216df9729ed3758217ec4ef4e25")!;
const imgContainer1 = imageUrl("figma-781161528ac0538b271947c006bf35cb72c88ae2")!;
const imgContainer2 = imageUrl("figma-014c991c387f104d4efbe8ff5824b458709520c1")!;
const imgContainer3 = imageUrl("figma-26fb85fd9c54aaf529281b6aa594f5f885e7687b")!;
type CardProps = {
  className?: string;
  cardType?: "Default Card" | "Reservation Card";
};

function Card({ className, cardType = "Default Card" }: CardProps) {
  const isDefaultCard = cardType === "Default Card";
  const isReservationCard = cardType === "Reservation Card";
  return (
    <div className={className || `relative ${isDefaultCard ? "h-[387px] w-[303px]" : "drop-shadow-[0px_6px_8px_rgba(0,0,0,0.12)] h-[532px] w-[373px]"}`} id={isDefaultCard ? "node-320_2536" : "node-320_2425"}>
      {isReservationCard && (
        <>
          <div className="absolute bg-white border border-[#ddd] border-solid h-[532px] left-0 rounded-[12px] top-0 w-[373px]" data-node-id="320:2426" />
          <p className="[word-break:break-word] absolute font-['SF_Pro:Regular'] font-normal leading-[normal] left-[102px] text-[#5e5e5e] text-[14px] top-[276px] whitespace-nowrap" data-node-id="320:2427" style={{ fontVariationSettings: '"wdth" 100' }}>
            You won’t be charged yet
          </p>
          <p className="[text-decoration-skip-ink:none] [text-underline-position:from-font] [word-break:break-word] absolute decoration-from-font decoration-solid font-['SF_Pro:Regular'] font-normal leading-[normal] left-[24px] text-[#222] text-[16px] top-[317px] underline whitespace-nowrap" data-node-id="320:2428" style={{ fontVariationSettings: '"wdth" 100' }}>
            500 x 5 nights
          </p>
          <p className="[text-decoration-skip-ink:none] [text-underline-position:from-font] [word-break:break-word] absolute decoration-from-font decoration-solid font-['SF_Pro:Regular'] font-normal leading-[normal] left-[24px] text-[#222] text-[16px] top-[352px] underline whitespace-nowrap" data-node-id="320:2429" style={{ fontVariationSettings: '"wdth" 100' }}>
            Long stay discount
          </p>
          <p className="[text-decoration-skip-ink:none] [text-underline-position:from-font] [word-break:break-word] absolute decoration-from-font decoration-solid font-['SF_Pro:Regular'] font-normal leading-[normal] left-[24px] text-[#222] text-[16px] top-[387px] underline whitespace-nowrap" data-node-id="320:2430" style={{ fontVariationSettings: '"wdth" 100' }}>
            Cleaning fee
          </p>
          <p className="[text-decoration-skip-ink:none] [text-underline-position:from-font] [word-break:break-word] absolute decoration-from-font decoration-solid font-['SF_Pro:Regular'] font-normal leading-[normal] left-[24px] text-[#222] text-[16px] top-[422px] underline whitespace-nowrap" data-node-id="320:2431" style={{ fontVariationSettings: '"wdth" 100' }}>
            Service fee
          </p>
          <p className="[word-break:break-word] absolute font-['SF_Pro:Semibold'] font-[590] leading-[normal] left-[24px] text-[#222] text-[16px] top-[489px] whitespace-nowrap" data-node-id="320:2432" style={{ fontVariationSettings: '"wdth" 100' }}>
            Total before taxes
          </p>
          <p className="[word-break:break-word] absolute font-['SF_Pro:Regular'] font-normal leading-[normal] left-[295px] text-[#222] text-[16px] top-[317px] whitespace-nowrap" data-node-id="320:2433" style={{ fontVariationSettings: '"wdth" 100' }}>
            $2,500
          </p>
          <p className="[word-break:break-word] absolute font-['SF_Pro:Regular'] font-normal leading-[normal] left-[301px] text-[#008a05] text-[16px] top-[352px] whitespace-nowrap" data-node-id="320:2434" style={{ fontVariationSettings: '"wdth" 100' }}>
            -$300
          </p>
          <p className="[word-break:break-word] absolute font-['SF_Pro:Regular'] font-normal leading-[normal] left-[309px] text-[#222] text-[16px] top-[387px] whitespace-nowrap" data-node-id="320:2435" style={{ fontVariationSettings: '"wdth" 100' }}>
            $200
          </p>
          <p className="[word-break:break-word] absolute font-['SF_Pro:Regular'] font-normal leading-[normal] left-[328px] text-[#222] text-[16px] top-[422px] whitespace-nowrap" data-node-id="320:2436" style={{ fontVariationSettings: '"wdth" 100' }}>
            $0
          </p>
          <p className="[word-break:break-word] absolute font-['SF_Pro:Regular'] font-normal leading-[normal] left-[294px] text-[#222] text-[16px] top-[489px] whitespace-nowrap" data-node-id="320:2437" style={{ fontVariationSettings: '"wdth" 100' }}>
            $2,400
          </p>
          <div className="absolute h-[26px] left-[24px] top-[24px] w-[57px]" data-node-id="320:2438">
            <p className="[word-break:break-word] absolute font-['SF_Pro:Semibold'] font-[590] leading-[normal] left-0 text-[#717171] text-[22px] top-0 whitespace-nowrap" data-node-id="320:2439" style={{ fontVariationSettings: '"wdth" 100' }}>
              $500
            </p>
            <div className="absolute h-0 left-0 top-[13px] w-[57px]" data-node-id="320:2440">
              <div className="absolute inset-[-2px_0_0_0]">
                <img alt="" className="block max-w-none size-full" src={imgLine16} />
              </div>
            </div>
          </div>
          <div className="absolute content-stretch flex gap-[4px] items-baseline left-[85px] top-[24px]" data-node-id="320:2441">
            <div className="h-[26px] relative shrink-0 w-[57px]" data-node-id="320:2442">
              <p className="[word-break:break-word] absolute font-['SF_Pro:Semibold'] font-[590] leading-[normal] left-0 text-[#222] text-[22px] top-0 whitespace-nowrap" data-node-id="320:2443" style={{ fontVariationSettings: '"wdth" 100' }}>
                $440
              </p>
            </div>
            <p className="[word-break:break-word] font-['SF_Pro:Regular'] font-normal leading-[normal] relative shrink-0 text-[#222] text-[16px] whitespace-nowrap" data-node-id="320:2444" style={{ fontVariationSettings: '"wdth" 100' }}>
              night
            </p>
          </div>
          <div className="absolute content-stretch flex gap-[4px] items-center left-[209px] top-[30px]" data-node-id="320:2445" data-name="price">
            <div className="content-stretch flex gap-[4px] items-center justify-end relative shrink-0" data-node-id="320:2446" data-name="star / price">
              <div className="relative shrink-0 size-[16px]" data-node-id="320:2447">
                <div className="absolute inset-[4.19%_6.28%_12.34%_6.28%]">
                  <img alt="" className="block max-w-none size-full" src={imgStar1} />
                </div>
              </div>
              <p className="[word-break:break-word] font-['SF_Pro:Regular'] font-normal leading-[normal] relative shrink-0 text-[#222] text-[14px] whitespace-nowrap" data-node-id="320:2448" style={{ fontVariationSettings: '"wdth" 100' }}>
                4.99
              </p>
            </div>
            <div className="relative shrink-0 size-[2px]" data-node-id="320:2449">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse16} />
            </div>
            <p className="[word-break:break-word] font-['SF_Pro:Regular'] font-normal leading-[normal] relative shrink-0 text-[#5e5e5e] text-[14px] whitespace-nowrap" data-node-id="320:2450" style={{ fontVariationSettings: '"wdth" 100' }}>
              337 reviews
            </p>
          </div>
          <div className="absolute h-[56px] left-[24px] top-[129px] w-[325px]" data-node-id="320:2451">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgRectangle2} />
          </div>
          <p className="[word-break:break-word] absolute font-['SF_Pro:Regular'] font-normal leading-[normal] left-[36px] text-[#5e5e5e] text-[14px] top-[156px] whitespace-nowrap" data-node-id="320:2452" style={{ fontVariationSettings: '"wdth" 100' }}>
            1 guest
          </p>
          <p className="[word-break:break-word] absolute font-['SF_Pro:Regular'] font-normal leading-[normal] left-[36px] text-[#5e5e5e] text-[14px] top-[100px] whitespace-nowrap" data-node-id="320:2453" style={{ fontVariationSettings: '"wdth" 100' }}>
            2/6/2023
          </p>
          <p className="[word-break:break-word] absolute font-['SF_Pro:Regular'] font-normal leading-[normal] left-[198px] text-[#5e5e5e] text-[14px] top-[100px] whitespace-nowrap" data-node-id="320:2454" style={{ fontVariationSettings: '"wdth" 100' }}>
            2/11/2023
          </p>
          <p className="[word-break:break-word] absolute font-['SF_Pro:Semibold'] font-[590] leading-[normal] left-[36px] text-[#222] text-[10px] top-[142px] whitespace-nowrap" data-node-id="320:2455" style={{ fontVariationSettings: '"wdth" 100' }}>
            GUESTS
          </p>
          <p className="[word-break:break-word] absolute font-['SF_Pro:Semibold'] font-[590] leading-[normal] left-[36px] text-[#222] text-[10px] top-[86px] whitespace-nowrap" data-node-id="320:2456" style={{ fontVariationSettings: '"wdth" 100' }}>
            CHECK-IN
          </p>
          <p className="[word-break:break-word] absolute font-['SF_Pro:Semibold'] font-[590] leading-[normal] left-[198px] text-[#222] text-[10px] top-[86px] whitespace-nowrap" data-node-id="320:2457" style={{ fontVariationSettings: '"wdth" 100' }}>
            CHECKOUT
          </p>
          <div className="absolute border border-[#717171] border-solid h-[56px] left-[24px] rounded-tl-[12px] top-[74px] w-[162.5px]" data-node-id="320:2458" />
          <div className="absolute flex h-[56px] items-center justify-center left-[186px] top-[74px] w-[163px]" data-node-id="320:2459">
            <div className="-scale-y-100 flex-none rotate-180">
              <div className="border-[#717171] border-b border-l border-solid border-t h-[56px] relative rounded-tl-[12px] w-[163px]" />
            </div>
          </div>
          <a aria-label="Reserve this stay" className="absolute content-stretch flex items-center justify-center left-[24px] px-[24px] py-[16px] rounded-[8px] top-[204px] w-[325px]" data-node-id="320:2460" href="/booking" style={{ backgroundImage: "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 325 51' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(33.785 -5.5463e-7 0.0000035344 72.091 -12.853 51)'><stop stop-color='rgba(211,55,83,1)' offset='0'/><stop stop-color='rgba(209,54,96,1)' offset='0.52835'/><stop stop-color='rgba(199,45,101,1)' offset='1'/></radialGradient></defs></svg>\")" }} data-name="gradient">
            <div className="content-stretch flex items-center relative shrink-0" data-node-id="I320:2460;72:1396">
              <p className="[word-break:break-word] font-['SF_Pro:Regular'] font-normal leading-[normal] relative shrink-0 text-[16px] text-white whitespace-nowrap" data-node-id="I320:2460;72:1397" style={{ fontVariationSettings: '"wdth" 100' }}>
                Reserve
              </p>
            </div>
          </a>
          <div className="absolute h-0 left-[24px] top-[465px] w-[325px]" data-node-id="320:2461">
            <div className="absolute inset-[-1px_0_0_0]">
              <img alt="" className="block max-w-none size-full" src={imgLine17} />
            </div>
          </div>
        </>
      )}
      {isDefaultCard && (
        <>
          <div className="absolute bg-[#b0b0b0] h-[287px] left-0 rounded-[12px] top-0 w-[303px]" data-node-id="320:2537" data-name="image" />
          <div className="absolute left-[263px] size-[24px] top-[16px]" data-node-id="320:2538" data-name="heart">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgHeart} />
          </div>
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
        </>
      )}
    </div>
  );
}

export default function ExactListingMain() {
  return (
    <div className="content-stretch flex items-start px-[80px] relative size-full" data-node-id="320:3372" data-name="main section">
      <div className="content-stretch flex flex-col h-[1417px] items-start relative shrink-0 w-[653px]" data-node-id="320:3373" data-name="Container">
        <div className="content-stretch flex flex-col h-[114px] items-start py-[32px] relative shrink-0 w-full" data-node-id="320:3374" data-name="Section">
          <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="320:3375" data-name="Heading 2">
            <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[26px] not-italic relative shrink-0 text-[#222] text-[22px] tracking-[-0.6978px] whitespace-nowrap" data-node-id="320:3376">
              Entire home in Gangneung-si, South Korea
            </p>
          </div>
          <div className="content-stretch flex flex-col items-start pt-[4px] relative shrink-0 w-full" data-node-id="320:3377" data-name="Container:margin">
            <div className="[word-break:break-word] font-['Airbnb_Cereal_VF:Regular'] h-[20px] leading-[20px] not-italic relative shrink-0 text-[#222] text-[16px] tracking-[-0.3125px] w-full whitespace-nowrap" data-node-id="320:3378" data-name="Numbered List">
              <p className="absolute left-0 top-[-2px]" data-node-id="320:3379">
                4 guests
              </p>
              <p className="absolute left-[62.52px] top-[-2px]" data-node-id="320:3380">{` · 2 bedrooms`}</p>
              <p className="absolute left-[162.3px] top-[-2px]" data-node-id="320:3381">{` · 2 beds`}</p>
              <p className="absolute left-[222.44px] top-[-2px]" data-node-id="320:3382">{` · 2 bathrooms`}</p>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col items-start justify-center pb-[12px] relative shrink-0 w-[653.328px]" data-node-id="320:3383" data-name="Button">
          <div className="border border-[#ddd] border-solid content-stretch flex gap-[24px] items-center px-[26px] py-[22px] relative rounded-[12px] shrink-0 w-full" data-node-id="320:3384" data-name="Container">
            <div className="content-stretch flex gap-[24px] items-center relative shrink-0" data-node-id="320:3385" data-name="Container">
              <div className="content-stretch flex gap-[2px] items-center justify-center relative shrink-0" data-node-id="320:3386" data-name="Image - Top guest favourite">
                <div className="h-[36px] relative shrink-0 w-[20.25px]" data-node-id="320:3387" data-name="Image">
                  <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={imgImage} />
                </div>
                <div className="content-stretch flex flex-col items-center pb-[4px] px-[4px] relative shrink-0" data-node-id="320:3388" data-name="Container">
                  <div className="[word-break:break-word] font-['Pretendard:Medium'] leading-[0] not-italic relative shrink-0 text-[#222] text-[18px] text-center tracking-[-0.4395px] whitespace-nowrap" data-node-id="320:3389">
                    <p className="leading-[18px] mb-0">Guest</p>
                    <p className="leading-[18px]">favourite</p>
                  </div>
                </div>
                <div className="h-[36px] relative shrink-0 w-[23.641px]" data-node-id="320:3390" data-name="Image">
                  <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={imgImage1} />
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start pb-[3px] relative shrink-0" data-node-id="320:3391" data-name="Container">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[20px] not-italic relative shrink-0 text-[#222] text-[16px] tracking-[-0.3125px] w-[265px]" data-node-id="320:3392">
                  One of the most loved homes on Airbnb, according to guests
                </p>
              </div>
            </div>
            <div className="content-stretch flex flex-col gap-[3px] items-center pb-[3px] relative shrink-0" data-node-id="320:3393" data-name="Container">
              <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[26px] not-italic relative shrink-0 text-[#222] text-[22px] tracking-[-0.6978px] whitespace-nowrap" data-node-id="320:3394">
                4.98
              </p>
              <div className="content-stretch flex gap-[2px] items-start relative shrink-0" data-node-id="320:3395" data-name="Container">
                <div className="relative shrink-0 size-[10px]" data-node-id="320:3396" data-name="Container">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgContainer} />
                </div>
                <div className="relative shrink-0 size-[10px]" data-node-id="320:3398" data-name="Container">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgContainer} />
                </div>
                <div className="relative shrink-0 size-[10px]" data-node-id="320:3400" data-name="Container">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgContainer} />
                </div>
                <div className="relative shrink-0 size-[10px]" data-node-id="320:3402" data-name="Container">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgContainer} />
                </div>
                <div className="relative shrink-0 size-[10px]" data-node-id="320:3404" data-name="Container">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgContainer} />
                </div>
              </div>
            </div>
            <div className="bg-[#ddd] h-[40px] relative shrink-0 w-[0.688px]" data-node-id="320:3406" data-name="Container" />
            <div className="[word-break:break-word] content-stretch flex flex-col font-['Pretendard:Medium'] items-center not-italic relative shrink-0 text-[#222] whitespace-nowrap" data-node-id="320:3407" data-name="Container">
              <p className="leading-[26px] relative shrink-0 text-[22px] tracking-[-0.6978px]" data-node-id="320:3408">
                487
              </p>
              <p className="leading-[16px] relative shrink-0 text-[12px]" data-node-id="320:3409">
                Reviews
              </p>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[24px] h-[410px] items-start py-[32px] relative shrink-0 w-full" data-node-id="320:3410" data-name="Section">
          <div className="content-stretch flex gap-[24px] items-start relative shrink-0 w-full" data-node-id="320:3411" data-name="Container">
            <div className="content-stretch flex items-start justify-center relative shrink-0 w-[40px]" data-node-id="320:3412" data-name="details-top">
              <div className="relative shrink-0 size-[34px]" data-node-id="320:3413" data-name="details-">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgDetails} />
              </div>
            </div>
            <div className="content-stretch flex flex-col items-start relative shrink-0 w-[425.906px]" data-node-id="320:3414" data-name="Container">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="320:3415" data-name="Heading 3">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[20px] not-italic relative shrink-0 text-[#222] text-[14px] tracking-[-0.1504px] whitespace-nowrap" data-node-id="320:3416">
                  Top 10% of homes
                </p>
              </div>
              <div className="content-stretch flex flex-col h-[22px] items-start pt-[2px] relative shrink-0 w-[425.906px]" data-node-id="320:3417" data-name="Container">
                <p className="[word-break:break-word] font-['Airbnb_Cereal_VF:Regular'] leading-[20px] not-italic relative shrink-0 text-[#6c6c6c] text-[14px] tracking-[-0.1504px] whitespace-nowrap" data-node-id="320:3418">
                  This home is highly ranked based on ratings, reviews and reliability.
                </p>
              </div>
            </div>
          </div>
          <div className="content-stretch flex gap-[24px] items-start relative shrink-0 w-full" data-node-id="320:3419" data-name="Container">
            <div className="bg-[rgba(255,255,255,0)] border-2 border-[var(--grays\/white,white)] border-solid content-stretch flex items-start justify-center overflow-clip relative rounded-[12px] shadow-[0px_0px_0px_1px_rgba(0,0,0,0.02),0px_2px_6px_0px_rgba(0,0,0,0.04),0px_4px_8px_0px_rgba(0,0,0,0.1)] shrink-0 size-[40px]" data-node-id="320:3420" data-name="details-near">
              <div className="relative shrink-0 size-[36px]" data-node-id="320:3421" data-name="details-">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgDetails1} />
              </div>
            </div>
            <div className="content-stretch flex flex-col items-start relative shrink-0 w-[558.063px]" data-node-id="320:3422" data-name="Container">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="320:3423" data-name="Heading 3">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[20px] not-italic relative shrink-0 text-[#222] text-[14px] tracking-[-0.1504px] whitespace-nowrap" data-node-id="320:3424">
                  Near Anmok Beach
                </p>
              </div>
              <div className="content-stretch flex flex-col h-[22px] items-start pt-[2px] relative shrink-0 w-[558.063px]" data-node-id="320:3425" data-name="Container">
                <p className="[word-break:break-word] font-['Airbnb_Cereal_VF:Regular'] leading-[20px] not-italic relative shrink-0 text-[#6c6c6c] text-[14px] tracking-[-0.1504px] whitespace-nowrap" data-node-id="320:3426">
                  Anmok Beach is about an 8-min walk away, with the coast close by for a seaside outing.
                </p>
              </div>
            </div>
          </div>
          <div className="content-stretch flex gap-[24px] items-start relative shrink-0 w-full" data-node-id="320:3427" data-name="details-kitchen">
            <div className="relative shrink-0 size-[40px]" data-node-id="320:3428" data-name="details-kitchen">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgDetailsKitchen} />
            </div>
            <div className="content-stretch flex flex-col items-start relative shrink-0 w-[549.453px]" data-node-id="320:3429" data-name="Container">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="320:3430" data-name="Heading 3">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[20px] not-italic relative shrink-0 text-[#222] text-[14px] tracking-[-0.1504px] whitespace-nowrap" data-node-id="320:3431">
                  Roomy home with a full kitchen
                </p>
              </div>
              <div className="content-stretch flex flex-col h-[22px] items-start pt-[2px] relative shrink-0 w-[549.453px]" data-node-id="320:3432" data-name="Container">
                <p className="[word-break:break-word] font-['Airbnb_Cereal_VF:Regular'] leading-[20px] not-italic relative shrink-0 text-[#6c6c6c] text-[14px] tracking-[-0.1504px] whitespace-nowrap" data-node-id="320:3433">
                  A roomy private home with a full kitchen gives your group space to cook and settle in.
                </p>
              </div>
            </div>
          </div>
          <div className="content-stretch flex gap-[24px] items-start relative shrink-0 w-full" data-node-id="320:3434" data-name="details-cleanliness">
            <div className="relative shrink-0 size-[40px]" data-node-id="320:3435" data-name="details-cleanliness">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgDetailsCleanliness} />
            </div>
            <div className="content-stretch flex flex-col items-start relative shrink-0 w-[584.578px]" data-node-id="320:3436" data-name="Container">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="320:3437" data-name="Heading 3">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[20px] not-italic relative shrink-0 text-[#222] text-[14px] tracking-[-0.1504px] whitespace-nowrap" data-node-id="320:3438">
                  Guests praise the cleanliness
                </p>
              </div>
              <div className="content-stretch flex flex-col h-[22px] items-start pt-[2px] relative shrink-0 w-[584.578px]" data-node-id="320:3439" data-name="Container">
                <p className="[word-break:break-word] font-['Airbnb_Cereal_VF:Regular'] leading-[20px] not-italic relative shrink-0 text-[#6c6c6c] text-[14px] tracking-[-0.1504px] whitespace-nowrap" data-node-id="320:3440">
                  Guests repeatedly praise the spotless rooms and thoughtful upkeep throughout the home.
                </p>
              </div>
            </div>
          </div>
          <div className="content-stretch flex gap-[24px] items-start relative shrink-0 w-full" data-node-id="320:3441" data-name="Container">
            <div className="content-stretch flex flex-col items-start relative shrink-0 size-[40px]" data-node-id="320:3442" data-name="details-host">
              <div className="content-stretch flex flex-col h-[40px] items-start justify-center relative rounded-[20px] shrink-0 w-full" data-node-id="320:3443" data-name="Button - Jun-gu is a superhost. Learn more about Jun-gu.">
                <div className="bg-[#ddd] content-stretch flex flex-col h-[40px] items-start overflow-clip relative rounded-[20px] shrink-0 w-full" data-node-id="320:3444" data-name="Container">
                  <div className="h-[40px] relative shrink-0 w-full" data-node-id="320:3445" data-name="details-">
                    <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgDetails2} />
                  </div>
                </div>
              </div>
              <div className="absolute content-stretch flex flex-col items-start left-[24px] top-[22px]" data-node-id="320:3446" data-name="Container">
                <div className="relative shrink-0 size-[20px]" data-node-id="320:3447" data-name="Container">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgContainer1} />
                </div>
              </div>
            </div>
            <div className="content-stretch flex flex-col items-start relative shrink-0 w-[173.734px]" data-node-id="320:3450" data-name="Container">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="320:3451" data-name="Heading 3">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[20px] not-italic relative shrink-0 text-[#222] text-[14px] tracking-[-0.1504px] whitespace-nowrap" data-node-id="320:3452">
                  Hosted by Jun-gu
                </p>
              </div>
              <div className="content-stretch flex flex-col h-[22px] items-start pt-[2px] relative shrink-0 w-[173.734px]" data-node-id="320:3453" data-name="Container">
                <p className="[word-break:break-word] font-['Airbnb_Cereal_VF:Regular'] leading-[20px] not-italic relative shrink-0 text-[#6c6c6c] text-[14px] tracking-[-0.1504px] whitespace-nowrap" data-node-id="320:3454">
                  Superhost · 6 years hosting
                </p>
              </div>
            </div>
          </div>
          <div className="content-stretch flex gap-[24px] items-start relative shrink-0 w-full" data-node-id="320:3455" data-name="Container">
            <div className="content-stretch flex items-center justify-center relative shrink-0 w-[40px]" data-node-id="320:3456" data-name="Container">
              <div className="content-stretch flex items-center justify-center relative shrink-0" data-node-id="320:3457" data-name="Button - Learn more about summaries">
                <div className="relative shrink-0 size-[16px]" data-node-id="320:3458" data-name="Container">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgContainer2} />
                </div>
              </div>
            </div>
            <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="320:3460" data-name="Container">
              <p className="[word-break:break-word] font-['Airbnb_Cereal_VF:Regular'] leading-[16px] not-italic relative shrink-0 text-[#6c6c6c] text-[12px] whitespace-nowrap" data-node-id="320:3461">
                Learn more about summaries
              </p>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="320:3462" data-name="Container">
          <div className="border-[#ddd] border-solid border-t h-px relative shrink-0 w-full" data-node-id="320:3463" data-name="Container" />
          <div className="content-stretch flex flex-col items-start pt-[32px] relative shrink-0 w-full" data-node-id="320:3464" data-name="Container">
            <div className="bg-[var(--fills---vibrant-\(use-plus-lighter-\|-darker\)\/quaternary,#f7f7f7)] content-stretch flex h-[50px] items-start overflow-clip p-[16px] relative rounded-[8px] shrink-0 w-full" data-node-id="320:3465" data-name="Container">
              <div className="flex-[621.328_0_0] h-full min-w-px relative" data-node-id="320:3466" data-name="Container">
                <p className="[word-break:break-word] absolute font-['Airbnb_Cereal_VF:Regular'] leading-[18px] left-0 not-italic text-[#222] text-[16px] top-[-2px] tracking-[-0.3125px] whitespace-nowrap" data-node-id="320:3467">{`Some info has been automatically translated. `}</p>
                <div className="absolute h-[18px] left-[334.03px] rounded-[4px] top-0 w-[100.313px]" data-node-id="320:3468" data-name="Button - Show original">
                  <p className="[text-underline-position:from-font] [word-break:break-word] absolute decoration-from-font decoration-solid font-['Pretendard:Medium'] leading-[18px] left-0 not-italic text-[#222] text-[16px] top-[-2px] tracking-[-0.3125px] underline whitespace-nowrap" data-node-id="320:3469">
                    Show original
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col items-start pb-[48px] pt-[32px] relative shrink-0 w-full" data-node-id="320:3470" data-name="Container">
          <div className="content-stretch flex flex-col h-[176px] items-start overflow-clip relative shrink-0 w-[653.328px]" data-node-id="320:3471" data-name="Container">
            <div className="[word-break:break-word] font-['SF_Pro:Regular'] font-normal leading-[0] relative shrink-0 text-[#222] text-[0px] tracking-[-0.3125px] w-[656px] whitespace-pre-wrap" data-node-id="320:3472" style={{ fontVariationSettings: '"wdth" 100' }}>
              <p className="font-['Airbnb_Cereal_VF:Regular'] leading-[22px] mb-0 not-italic text-[16px]">Inbyulgram | @stay_2572</p>
              <p className="font-['Airbnb_Cereal_VF:Regular'] leading-[22px] mb-0 not-italic text-[16px]">{`This is' stay 2572 ', located on the way to Anmok Coffee Street.`}</p>
              <p className="font-['Airbnb_Cereal_VF:Regular'] leading-[22px] mb-0 not-italic text-[16px]">{`We will try to provide a complete 'rest' for our guests.`}</p>
              <p className="leading-[22px] mb-0 text-[16px]">​</p>
              <p className="leading-[22px] mb-0 text-[16px]">​</p>
              <p className="font-['Airbnb_Cereal_VF:Regular'] leading-[22px] mb-0 not-italic text-[16px]">{`Stay 2572 provides a 40-pyeong space used by the host as a private house. `}</p>
              <p className="font-['Airbnb_Cereal_VF:Regular'] leading-[22px] mb-0 not-italic text-[16px]">(This is for 4 people)</p>
              <p className="leading-[22px] mb-0 text-[16px]">​</p>
              <p className="font-['Airbnb_Cereal_VF:Regular'] leading-[22px] mb-0 not-italic text-[16px]">[Check-in and check-out time]</p>
              <p className="font-['Airbnb_Cereal_VF:Regular'] leading-[22px] mb-0 not-italic text-[16px]">- Check-in: 15: 00/Check-out: 11: 00 (The check-in and check-out times are the promise of the host and the guest)</p>
              <p className="font-['Airbnb_Cereal_VF:Regular'] leading-[22px] mb-0 not-italic text-[16px]">- Early check-in and late check-out are not possible because it takes a lot of time to clean the accommodation. Thank you for your understanding.</p>
              <p className="leading-[22px] mb-0 text-[16px]">​</p>
              <p className="font-['Airbnb_Cereal_VF:Regular'] leading-[22px] mb-0 not-italic text-[16px]">[Guest spaces/facilities]</p>
              <p className="font-['Airbnb_Cereal_VF:Regular'] leading-[22px] mb-0 not-italic text-[16px]">- Internet TV, free Wi-Fi, Netflix (host account available)</p>
              <p className="font-['Airbnb_Cereal_VF:Regular'] leading-[22px] mb-0 not-italic text-[16px]">- Self-catering kitchen facilities (induction, microwave, water purifier, plates, utensils, etc.)</p>
              <p className="font-['Airbnb_Cereal_VF:Regular'] leading-[22px] mb-0 not-italic text-[16px]">- Washing machine, dryer machine (contact host)</p>
              <p className="font-['Airbnb_Cereal_VF:Regular'] leading-[22px] mb-0 not-italic text-[16px]">- Air conditioner, toilet heater, hair dryer, curling iron</p>
              <p className="font-['Airbnb_Cereal_VF:Regular'] leading-[22px] mb-0 not-italic text-[16px]">- Shampoo, conditioner, body wash, toothpaste, towel, etc.</p>
              <p className="font-['Airbnb_Cereal_VF:Regular'] leading-[22px] mb-0 not-italic text-[16px]">- Various board games</p>
              <p className="font-['Airbnb_Cereal_VF:Regular'] leading-[22px] mb-0 not-italic text-[16px]">- LG Stanbymi TV in the bedroom</p>
              <p className="leading-[22px] mb-0 text-[16px]">​</p>
              <p className="font-['Pretendard:Medium'] leading-[22px] mb-0 not-italic text-[16px]">The space</p>
              <p className="font-['Airbnb_Cereal_VF:Regular'] leading-[22px] mb-0 not-italic text-[16px]">{`+ Guests can use the 'Diamond Karaoke' on the 1st basement floor of the accommodation at a 50% discount (1 hour rate only/excluding drinks).`}</p>
              <p className="leading-[22px] mb-0 text-[16px]">​</p>
              <p className="font-['Pretendard:Medium'] leading-[22px] mb-0 not-italic text-[16px]">Guest access</p>
              <p className="font-['Airbnb_Cereal_VF:Regular'] leading-[22px] mb-0 not-italic text-[16px]">All of the 3rd floor private space</p>
              <p className="leading-[22px] mb-0 text-[16px]">​</p>
              <p className="font-['Pretendard:Medium'] leading-[22px] mb-0 not-italic text-[16px]">Other things to note</p>
              <p className="font-['Airbnb_Cereal_VF:Regular'] leading-[22px] mb-0 not-italic text-[16px]">+ STAY 2572 is a guest accommodation where the host lives and manages. The host lives in the building, so please feel free to contact us if you have any inconvenience.</p>
              <p className="leading-[22px] mb-0 text-[16px]">​</p>
              <p className="font-['Airbnb_Cereal_VF:Regular'] leading-[22px] mb-0 not-italic text-[16px]">+ As the space where the host lives, we have provided good appliances, furniture, and bedding. Please use it cleanly so that visitors can stay comfortably.</p>
              <p className="leading-[22px] mb-0 text-[16px]">​</p>
              <p className="font-['Airbnb_Cereal_VF:Regular'] leading-[22px] mb-0 not-italic text-[16px]">+ In particular, the walls of the accommodation are painted with eco-friendly paint, so they are easily discolored even with a slight collision.Please be careful as you are responsible for reimbursement in case of contamination.</p>
              <p className="leading-[22px] mb-0 text-[16px]">​</p>
              <p className="font-['Airbnb_Cereal_VF:Regular'] leading-[22px] mb-0 not-italic text-[16px]">+ Due to the structure of the accommodation, soundproofing between bedrooms is not good, so please understand this.</p>
              <p className="leading-[22px] mb-0 text-[16px]">​</p>
              <p className="font-['Airbnb_Cereal_VF:Regular'] leading-[22px] mb-0 not-italic text-[16px]">+ It is difficult to enter with pets. Thank you for your understanding.</p>
              <p className="leading-[22px] mb-0 text-[16px]">​</p>
              <p className="font-['Airbnb_Cereal_VF:Regular'] leading-[22px] mb-0 not-italic text-[16px]">+ If the bathroom is cold, you can operate the warm air blower in the bathroom, and the host will guide you directly when you enter the room. (Winter)</p>
              <p className="leading-[22px] mb-0 text-[16px]">​</p>
              <p className="font-['Airbnb_Cereal_VF:Regular'] leading-[22px] mb-0 not-italic text-[16px]">+ If you need to use a dishwasher/washing machine, please contact the host.</p>
              <p className="leading-[22px] mb-0 text-[16px]">​</p>
              <p className="font-['Airbnb_Cereal_VF:Regular'] leading-[22px] mb-0 not-italic text-[16px]">+ You can cook food in the kitchen, but please avoid foods with a lot of smell or smoke (pork barbecue, etc.) as much as possible.</p>
              <p className="leading-[22px] mb-0 text-[16px]">​</p>
              <p className="font-['Airbnb_Cereal_VF:Regular'] leading-[22px] mb-0 not-italic text-[16px]">+ Late check-out is not possible.</p>
              <p className="font-['Airbnb_Cereal_VF:Regular'] leading-[22px] mb-0 not-italic text-[16px]">Please observe the check-out time for the next guest.</p>
              <p className="leading-[22px] mb-0 text-[16px]">​</p>
              <p className="font-['Airbnb_Cereal_VF:Regular'] leading-[22px] mb-0 not-italic text-[16px]">+ This accommodation is a space for guests and is not used as a shooting location for commercial purposes. Reservations for commercial purposes (broadcasting/movies/YouTube, etc.) are not allowed.</p>
              <p className="leading-[22px] mb-0 text-[16px]">​</p>
              <p className="font-['Airbnb_Cereal_VF:Regular'] leading-[22px] mb-0 not-italic text-[16px]">+ This accommodation is located on the 3rd floor and there is no elevator. Please note that it may be inconvenient for the elderly or guests with a lot of luggage.</p>
              <p className="leading-[22px] mb-0 text-[16px]">​</p>
              <p className="font-['Airbnb_Cereal_VF:Regular'] leading-[22px] mb-0 not-italic text-[16px]">​+ The props/supplies provided in STAY 2572 are items that the host lives and uses directly. Please note that you are responsible for reimbursement/recovery in the event of theft/damage.</p>
              <p className="leading-[22px] mb-0 text-[16px]">​</p>
              <p className="font-['Pretendard:Medium'] leading-[22px] mb-0 not-italic text-[16px]">Registration details</p>
              <p className="font-['Airbnb_Cereal_VF:Regular'] leading-[22px] mb-0 not-italic text-[16px]">Region of Issuance: Gangwon-do, Gangneung-si</p>
              <p className="font-['Airbnb_Cereal_VF:Regular'] leading-[22px] mb-0 not-italic text-[16px]">Licence Type: Foreign Tourist Urban Homestay Business</p>
              <p className="font-['Airbnb_Cereal_VF:Regular'] leading-[22px] not-italic text-[16px]">Licence Number: No. 2022-15</p>
            </div>
          </div>
          <div className="content-stretch flex flex-col items-start pt-[16px] relative shrink-0 w-full" data-node-id="320:3473" data-name="Container:margin">
            <div className="h-[48px] relative shrink-0 w-full" data-node-id="320:3474" data-name="Container">
              <div className="absolute bg-[var(--fills---vibrant-\(use-plus-lighter-\|-darker\)\/tertiary,#f2f2f2)] h-[48px] left-0 rounded-[12px] top-0 w-[132.219px]" data-node-id="320:3475" data-name="Link - Show more about this place">
                <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Pretendard:Medium'] leading-[20px] left-[66px] not-italic text-[#222] text-[16px] text-center top-[12px] tracking-[-0.3125px] whitespace-nowrap" data-node-id="320:3476">
                  Show more
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="320:3477" data-name="Container">
          <div className="border-[#ddd] border-solid border-t h-px relative shrink-0 w-full" data-node-id="320:3478" data-name="Container" />
          <div className="content-stretch flex flex-col h-[416.438px] items-start py-[48px] relative shrink-0 w-[653.328px]" data-node-id="320:3479" data-name="Section:margin">
            <div className="absolute content-stretch flex flex-col items-start left-0 top-[48px] w-[653.328px]" data-node-id="320:3480" data-name="Section">
              <div className="content-stretch flex items-end justify-between pb-[24px] relative shrink-0 w-full" data-node-id="320:3481" data-name="Container">
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-[179.453px]" data-node-id="320:3482" data-name="Section">
                  <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[26px] not-italic relative shrink-0 text-[#222] text-[22px] tracking-[-0.6978px] whitespace-nowrap" data-node-id="320:3483">{`Where you'll sleep`}</p>
                </div>
              </div>
              <div className="content-stretch flex flex-col h-[278.438px] items-start relative shrink-0 w-full" data-node-id="320:3484" data-name="Container:margin">
                <div className="absolute content-stretch flex flex-col h-[286.438px] items-start left-[-8px] overflow-clip top-[-8px] w-[669.328px]" data-node-id="320:3485" data-name="Container">
                  <div className="content-stretch flex h-[286.438px] items-start overflow-clip relative shrink-0 w-full" data-node-id="320:3486" data-name="List">
                    <div className="content-stretch flex flex-col h-full items-start p-[8px] relative shrink-0 w-[334.656px]" data-node-id="320:3487" data-name="List Item">
                      <div className="content-stretch flex flex-col h-[270.438px] items-start relative rounded-[8px] shrink-0 w-[318.656px]" data-node-id="320:3488" data-name="Button">
                        <div className="h-[212.438px] relative rounded-[8px] shrink-0 w-full" data-node-id="320:3489" data-name="Image (Bedroom1, 1 Queen sized bed)">
                          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[8px] size-full" src={imgImageBedroom11QueenSizedBed} />
                        </div>
                        <div className="content-stretch flex flex-col h-[36px] items-start pt-[16px] relative shrink-0 w-[318.656px]" data-node-id="320:3490" data-name="Container">
                          <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[20px] not-italic relative shrink-0 text-[#222] text-[16px] tracking-[-0.3125px] whitespace-nowrap" data-node-id="320:3491">
                            Bedroom 1
                          </p>
                        </div>
                        <div className="content-stretch flex flex-col h-[22px] items-start pt-[4px] relative shrink-0 w-[318.656px]" data-node-id="320:3492" data-name="Container">
                          <p className="[word-break:break-word] font-['Airbnb_Cereal_VF:Regular'] leading-[18px] not-italic relative shrink-0 text-[#6c6c6c] text-[14px] tracking-[-0.1504px] whitespace-nowrap" data-node-id="320:3493">
                            1 queen bed
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-col h-full items-start p-[8px] relative shrink-0 w-[334.656px]" data-node-id="320:3494" data-name="List Item">
                      <div className="content-stretch flex flex-col h-[270.438px] items-start relative rounded-[8px] shrink-0 w-[318.656px]" data-node-id="320:3495" data-name="Button">
                        <div className="h-[212.438px] relative rounded-[8px] shrink-0 w-full" data-node-id="320:3496" data-name="Image (Bedroom 2)">
                          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[8px] size-full" src={imgImageBedroom2} />
                        </div>
                        <div className="content-stretch flex flex-col h-[36px] items-start pt-[16px] relative shrink-0 w-[318.656px]" data-node-id="320:3497" data-name="Container">
                          <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[20px] not-italic relative shrink-0 text-[#222] text-[16px] tracking-[-0.3125px] whitespace-nowrap" data-node-id="320:3498">
                            Bedroom 2
                          </p>
                        </div>
                        <div className="content-stretch flex flex-col h-[22px] items-start pt-[4px] relative shrink-0 w-[318.656px]" data-node-id="320:3499" data-name="Container">
                          <p className="[word-break:break-word] font-['Airbnb_Cereal_VF:Regular'] leading-[18px] not-italic relative shrink-0 text-[#6c6c6c] text-[14px] tracking-[-0.1504px] whitespace-nowrap" data-node-id="320:3500">
                            1 queen bed
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="h-full relative shrink-0 w-[466.656px]" data-node-id="320:3501" data-name="Container">
        <div className="absolute content-stretch flex flex-col items-start left-[93.33px] pb-[48px] top-0 w-[372.328px]" data-node-id="320:3502" data-name="Container">
          <Card cardType="Reservation Card" className="drop-shadow-[0px_6px_8px_rgba(0,0,0,0.12)] h-[532px] relative shrink-0 w-[373px]" />
          <div className="content-stretch flex flex-col h-[42px] items-start pt-[24px] relative shrink-0 w-full" data-node-id="320:3504" data-name="Container">
            <div className="h-[18px] relative rounded-[4px] shrink-0 w-[119.766px]" data-node-id="320:3505" data-name="Button">
              <div className="absolute content-stretch flex items-center left-0 top-0" data-node-id="320:3506" data-name="Text">
                <div className="content-stretch flex flex-col h-[16px] items-start pr-[16px] relative shrink-0 w-[32px]" data-node-id="320:3507" data-name="Text">
                  <div className="relative shrink-0 size-[16px]" data-node-id="320:3508" data-name="Container">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgContainer3} />
                  </div>
                </div>
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[18px] not-italic relative shrink-0 text-[#6c6c6c] text-[14px] text-center tracking-[-0.1504px] whitespace-nowrap" data-node-id="320:3510">
                  Report listing
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
