import { imageUrl } from "@/assets/images";

const imgLogo = imageUrl("figma-37640204d9db35f46d0e258b7b07ac83a5018eeb")!;
const imgLine1 = imageUrl("figma-bf6bcc14097fa4e01db025a0d40c0491b5e9c906")!;
const imgLine2 = imageUrl("figma-3f2ac8cabecd1e50a2a2136aa73feef2bbe3a673")!;
const imgGroup2 = imageUrl("figma-586b9126dcbc508ca6394a5cff55d60171d66f1f")!;
const imgFrame17 = imageUrl("figma-c87365976a587df3211d2afaada0e88b5871a716")!;
const imgGroup3 = imageUrl("figma-9d90fc45692264d42d42e85408467dc059e00c9f")!;
const imgEllipse8 = imageUrl("figma-e69ae2960526bfcc1d34eec223282cfd5e385ed1")!;
const imgGroup5 = imageUrl("figma-d652e8e77de9e960eccb0ab759556aedc86423d0")!;
const imgGroup6 = imageUrl("figma-92f54b45cd8ad9772200a9836d235aa85a6285e7")!;
const imgEllipse11 = imageUrl("figma-2fdd8041f21d69244b59e21ba186f3a652a6bf90")!;
const imgEllipse12 = imageUrl("figma-a77e3e7f1c8265680025c1ed049f264a56f79475")!;
const imgLine8 = imageUrl("figma-d719a7fb116e02af869979252a1c9ddde0a2a06f")!;

function Logo({ className }: { className?: string }) {
  return (
    <div className={className || "h-[32px] relative w-[102px]"} data-node-id="320:2310" data-name="Logo">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgLogo} />
    </div>
  );
}
type NavigationProps = {
  className?: string;
  type?: "Main Navigation";
};

function Navigation({ className, type = "Main Navigation" }: NavigationProps) {
  return (
    <div className={className || "bg-white border border-[#ddd] border-solid h-[81px] relative w-[1440px]"} data-node-id="320:2352">
      <div className="absolute bg-white border border-[#ebebeb] border-solid content-stretch drop-shadow-[0px_4px_2px_rgba(0,0,0,0.04)] flex gap-[24px] items-center left-[543px] pl-[28px] pr-[8px] py-[8px] rounded-[500px] top-[16px]" data-node-id="320:2353" data-name="Drop down">
        <div className="content-stretch flex gap-[16px] items-center relative shrink-0" data-node-id="I320:2353;27:9201">
          <p className="[word-break:break-word] font-['SF_Pro:Semibold'] font-[590] leading-[normal] relative shrink-0 text-[#222] text-[13px] whitespace-nowrap" data-node-id="I320:2353;27:9202" style={{ fontVariationSettings: '"wdth" 100' }}>
            Anywhere
          </p>
          <div className="flex h-[24px] items-center justify-center relative shrink-0 w-0" data-node-id="I320:2353;27:9203">
            <div className="flex-none rotate-90">
              <div className="h-0 relative w-[24px]">
                <div className="absolute inset-[-1px_0_0_0]">
                  <img alt="" className="block max-w-none size-full" src={imgLine1} />
                </div>
              </div>
            </div>
          </div>
          <p className="[word-break:break-word] font-['SF_Pro:Semibold'] font-[590] leading-[normal] relative shrink-0 text-[#222] text-[13px] whitespace-nowrap" data-node-id="I320:2353;27:9204" style={{ fontVariationSettings: '"wdth" 100' }}>
            Any week
          </p>
          <div className="flex h-[24px] items-center justify-center relative shrink-0 w-0" data-node-id="I320:2353;27:9205">
            <div className="flex-none rotate-90">
              <div className="h-0 relative w-[24px]">
                <div className="absolute inset-[-1px_0_0_0]">
                  <img alt="" className="block max-w-none size-full" src={imgLine2} />
                </div>
              </div>
            </div>
          </div>
          <p className="[word-break:break-word] font-['SF_Pro:Regular'] font-normal leading-[normal] relative shrink-0 text-[#5e5e5e] text-[13px] whitespace-nowrap" data-node-id="I320:2353;27:9206" style={{ fontVariationSettings: '"wdth" 100' }}>
            Add guests
          </p>
        </div>
        <div className="relative shrink-0 size-[32px]" data-node-id="I320:2353;27:9207">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup2} />
        </div>
      </div>
      <div className="absolute h-[38px] left-[1110px] top-[20px] w-[249px]" data-node-id="320:2354" data-name="Login">
        <div className="absolute inset-[0_0_0_67.47%]" data-node-id="I320:2354;6:802">
          <div className="absolute bg-white border border-[#ebebeb] border-solid h-[38px] left-0 rounded-[29px] top-0 w-[81px]" data-node-id="I320:2354;6:747" />
          <div className="absolute h-[8px] left-[12px] top-[15px] w-[14px]" data-node-id="I320:2354;6:761">
            <div className="absolute inset-[-18.75%_0_0_0]">
              <img alt="" className="block max-w-none size-full" src={imgFrame17} />
            </div>
          </div>
          <div className="absolute h-[34px] left-[42px] top-[2px] w-[32px]" data-node-id="I320:2354;6:789">
            <div className="absolute left-[2px] size-[30px] top-[2px]" data-node-id="I320:2354;6:790">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup3} />
            </div>
            <div className="absolute left-[23px] size-[10px] top-[-1px]" data-node-id="I320:2354;6:792">
              <div className="absolute inset-[-10%]">
                <img alt="" className="block max-w-none size-full" src={imgEllipse8} />
              </div>
            </div>
            <div className="absolute contents left-[4.81px] top-[4.81px]" data-node-id="I320:2354;6:793" data-name="Mask group">
              <div className="absolute contents left-[5.75px] top-[8.56px]" data-node-id="I320:2354;6:795">
                <div className="absolute h-[33.75px] left-[5.75px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-0.938px_-3.75px] mask-size-[24.375px_24.375px] top-[8.56px] w-[22.5px]" data-node-id="I320:2354;6:796" style={{ maskImage: `url("${imgGroup5}")` }}>
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup6} />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute inset-[28.95%_42.17%_28.95%_51.41%]" data-node-id="I320:2354;6:807">
          <div className="absolute left-0 size-[16px] top-0" data-node-id="I320:2354;6:803">
            <div className="absolute inset-[-4.69%]">
              <img alt="" className="block max-w-none size-full" src={imgEllipse11} />
            </div>
          </div>
          <div className="absolute h-[16px] left-[5px] top-0 w-[6px]" data-node-id="I320:2354;6:804">
            <div className="absolute inset-[-4.69%_-12.5%]">
              <img alt="" className="block max-w-none size-full" src={imgEllipse12} />
            </div>
          </div>
          <div className="absolute h-0 left-0 top-[9px] w-[16px]" data-node-id="I320:2354;6:806">
            <div className="absolute inset-[-1.5px_0_0_0]">
              <img alt="" className="block max-w-none size-full" src={imgLine8} />
            </div>
          </div>
        </div>
        <p className="[word-break:break-word] absolute font-['SF_Pro:Semibold'] font-[590] inset-[28.95%_58.23%_26.32%_0] leading-[normal] text-[#222] text-[14px] whitespace-nowrap" data-node-id="I320:2354;8:187" style={{ fontVariationSettings: '"wdth" 100' }}>
          Become a Host
        </p>
      </div>
      <Logo className="absolute h-[32px] left-[79px] top-[20px] w-[102px]" />
      <a aria-label="Weekend Stays home" className="absolute h-[32px] left-[79px] top-[20px] w-[102px]" href="/" />
    </div>
  );
}

export default function ExactListingNav() {
  return <Navigation className="bg-white border border-[#ddd] border-solid relative size-full" />;
}
