import { imageUrl } from "@/assets/images";

const imgText = imageUrl("figma-bd634c456616e88a1a5b38bdef9c331efff51145")!;

export default function ExactListingActions() {
  return (
    <div className="relative size-full" data-node-id="320:3358" data-name="Container">
      <div className="absolute h-[34px] left-[-8px] rounded-[8px] top-0 w-[88.453px]" data-node-id="320:3359" data-name="Button">
        <div className="absolute content-stretch flex items-center left-[8px] top-[8px]" data-node-id="320:3360" data-name="Container">
          <div className="content-stretch flex items-start pr-[8px] relative shrink-0" data-node-id="320:3361" data-name="Text:margin">
            <div className="relative shrink-0 size-[16px]" data-node-id="320:3362" data-name="Text">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgText} />
            </div>
          </div>
          <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[18px] not-italic relative shrink-0 text-[#222] text-[14px] text-center tracking-[-0.1504px] whitespace-nowrap" data-node-id="320:3364">
            Share
          </p>
        </div>
      </div>
    </div>
  );
}
