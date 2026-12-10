import { useState } from "react";
import { imageUrl } from "@/assets/images";

const imgText = imageUrl("figma-89c46194b87cf91580c3883ade4b14878a2e9519")!;

export default function ExactListingSave() {
  const [saved, setSaved] = useState(false);
  return (
    <div className="relative size-full" data-node-id="320:3365" data-name="Container">
      <button aria-label={saved ? "Remove from wishlist" : "Add to wishlist"} aria-pressed={saved} className="absolute h-[34px] left-[12px] rounded-[8px] top-0 w-[64.234px]" data-node-id="320:3366" onClick={() => setSaved((value) => !value)} type="button">
        <div className="absolute content-stretch flex items-center left-[8px] top-[8px]" data-node-id="320:3367" data-name="Container">
          <div className="content-stretch flex items-start pr-[8px] relative shrink-0" data-node-id="320:3368" data-name="Text:margin">
            <div className="relative shrink-0 size-[16px]" data-node-id="320:3369" data-name="Text">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgText} />
            </div>
          </div>
          <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[18px] not-italic relative shrink-0 text-[#222] text-[14px] text-center tracking-[-0.1504px] whitespace-nowrap" data-node-id="320:3371">
            Save
          </p>
        </div>
      </button>
    </div>
  );
}
