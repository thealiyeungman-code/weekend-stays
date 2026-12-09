import { useState } from "react";
import { imageUrl } from "@/assets/images";

const imgStateDefaultStatusUnchecked = imageUrl("figma-261290ac4a3b3844837a2b2086efeed5109c8b86")!;
const imgStateHoverStatusUnchecked = imageUrl("figma-3dc2fd7b99f780a7b7ba73a04b2c3dfdb222adbc")!;
const imgImage = imageUrl("figma-bf2b1ad6fe955ca0e54ab44f03985217a305b678")!;
const imgGroup = imageUrl("figma-ddd93a20bdf00be6c3c640bd083957d77a10a529")!;
const imgContainer = imageUrl("figma-1b9c080bf72ca2fcb6b4d519d22aa08bebaeec65")!;
const imgContainer1 = imageUrl("figma-7a3b266bc6a2ecaef18e16f58534b2e7672c17ec")!;
const imgLD1891 = imageUrl("figma-676ab5ef4b69df97793ecedf0047ec7b131a832d")!;
const imgLD1892 = imageUrl("figma-ca8e42c58c9d8bd8f058417463be5bcd16135a73")!;
const imgLD1878 = imageUrl("figma-25e85121ba52db648b365ac1ab9798b57e360a57")!;
const imgLD390 = imageUrl("figma-fdb4eedcd55b004ea7c2cd19bdbc3159c4e3d441")!;
const imgLD391 = imageUrl("figma-eab4096c24cbda35b6228ce27b161304a6e9b210")!;
const imgLD334 = imageUrl("figma-3751a627b061e3687e72fb61f31b51d8ad431de9")!;
const imgLD308 = imageUrl("figma-be7f7e69410bba139de68242707ed6060d5ebe73")!;
const imgMaskGroup = imageUrl("figma-447356c6540bc709df281085ee58492bfc5a1569")!;
const imgLD244 = imageUrl("figma-b875c2fad6dedf5ac80ce5f6109ec6c416c3c339")!;
type RadioButtonProps = {
  className?: string;
  state?: "Default" | "Hover";
  status?: boolean;
  selected?: boolean;
  label?: string;
  onSelect?: () => void;
};

function RadioButton({ className, state = "Default", status = false, selected = false, label, onSelect }: RadioButtonProps) {
  const isHoverAndFalse = state === "Hover" && !status;
  return (
    <button
      aria-label={label}
      aria-pressed={selected}
      className={`${className || "relative size-[24px]"} border-0 bg-transparent p-0`}
      id={isHoverAndFalse ? "node-320_2659" : "node-320_2657"}
      onClick={onSelect}
      type="button"
    >
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={isHoverAndFalse ? imgStateHoverStatusUnchecked : imgStateDefaultStatusUnchecked} />
      {selected && <span aria-hidden className="absolute bg-[#222] left-[7px] rounded-full size-[10px] top-[7px]" />}
    </button>
  );
}

export default function ExactBookingMain() {
  const [message, setMessage] = useState("");
  const [paymentChoice, setPaymentChoice] = useState("");
  return (
    <div className="grid grid-cols-[___0px_1010px_0px] grid-rows-[_651px] pb-[64px] pt-[32px] relative size-full" data-node-id="320:3786" data-name="Section">
      <div className="col-1 content-stretch flex flex-col items-start justify-self-start relative row-1 self-stretch shrink-0 w-0" data-node-id="320:3787" data-name="Container:margin">
        <div className="absolute bg-[var(--fills---vibrant-\(use-plus-lighter-\|-darker\)\/quaternary,#f7f7f7)] left-[-68px] rounded-[22px] size-[44px] top-0" data-node-id="320:3788" data-name="Text" />
        <div className="absolute content-stretch flex h-[16px] items-center justify-center left-[-54px] top-[14px]" data-node-id="320:3789" data-name="Text">
          <div className="relative shrink-0 size-[16px]" data-node-id="320:3790" data-name="Container">
            <div className="absolute inset-[12.5%_6.25%_12.5%_10.67%]" data-node-id="320:3791" data-name="Group">
              <div className="absolute inset-[-5.89%_0_-5.89%_-7.52%]">
                <img alt="" className="block max-w-none size-full" src={imgGroup} />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="col-2 content-stretch flex flex-col items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-node-id="320:3793" data-name="Container">
        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="320:3794" data-name="Heading 1">
          <p className="[word-break:break-word] font-['Airbnb_Cereal_VF:Semi_Bold'] leading-[36px] not-italic relative shrink-0 text-[#222] text-[32px] tracking-[-0.5537px] whitespace-nowrap" data-node-id="320:3795">
            Confirm and pay
          </p>
        </div>
        <div className="content-stretch flex gap-[80px] h-[615px] items-start pt-[24px] relative shrink-0 w-full" data-node-id="320:3796" data-name="Container">
          <div className="content-stretch flex flex-col gap-[24px] h-full items-start relative shrink-0 w-[540px]" data-node-id="320:3797" data-name="Container">
            <div className="bg-[rgba(255,255,255,0)] content-stretch flex flex-col items-start overflow-clip p-[24px] relative rounded-[24px] shadow-[0px_0px_0px_1px_rgba(0,0,0,0.02),0px_2px_6px_0px_rgba(0,0,0,0.04),0px_4px_8px_0px_rgba(0,0,0,0.1)] shrink-0 w-[540px]" data-node-id="320:3798" data-name="Container">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="320:3799" data-name="Heading 2">
                <p className="[word-break:break-word] font-['Airbnb_Cereal_VF:Semi_Bold'] leading-[24px] not-italic relative shrink-0 text-[#222] text-[18px] tracking-[-0.6195px] whitespace-nowrap" data-node-id="320:3800">
                  1. Choose when to pay
                </p>
              </div>
              <div className="content-stretch flex flex-col items-start pt-[16px] relative shrink-0 w-full" data-node-id="320:3801" data-name="Container">
                <div className="border-[#ddd] border-b border-solid content-stretch flex flex-col items-start relative shrink-0 w-[492px]" data-node-id="320:3802" data-name="Container">
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="320:3803" data-name="Container">
                    <div className="content-stretch flex flex-col items-start pb-[16px] relative shrink-0 w-full" data-node-id="320:3804" data-name="Container">
                      <div className="content-stretch flex gap-[16px] h-[24px] items-start relative rounded-[1px] shrink-0" data-node-id="320:3805" data-name="Label">
                        <div className="content-stretch flex flex-col h-full items-start justify-center relative shrink-0 w-[452px]" data-node-id="320:3806" data-name="Container">
                          <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="320:3807" data-name="Container">
                            <p className="[word-break:break-word] font-['Airbnb_Cereal_VF:Regular'] leading-[20px] not-italic relative shrink-0 text-[#222] text-[16px] tracking-[-0.3125px] whitespace-nowrap" data-node-id="320:3808">
                              Pay £340.91 now
                            </p>
                          </div>
                          <div className="content-stretch flex flex-col h-[4px] items-start pt-[4px] relative shrink-0 w-full" data-node-id="320:3809" data-name="Container:margin" />
                        </div>
                        <RadioButton className="relative shrink-0 size-[24px]" label="Pay £340.91 now" onSelect={() => setPaymentChoice("now")} selected={paymentChoice === "now"} state="Hover" />
                      </div>
                    </div>
                    <div className="border-[#ebebeb] border-b border-solid h-px relative shrink-0 w-full" data-node-id="320:3811" data-name="Container" />
                    <div className="content-stretch flex flex-col items-start py-[16px] relative shrink-0 w-full" data-node-id="320:3812" data-name="Container">
                      <div className="content-stretch flex gap-[16px] h-[42px] items-start relative rounded-[1px] shrink-0 w-full" data-node-id="320:3813" data-name="Label">
                        <div className="content-stretch flex flex-[452_0_0] flex-col h-full items-start justify-center min-w-px relative" data-node-id="320:3814" data-name="Container">
                          <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="320:3815" data-name="Container">
                            <p className="[word-break:break-word] font-['Airbnb_Cereal_VF:Regular'] leading-[20px] not-italic relative shrink-0 text-[#222] text-[16px] tracking-[-0.3125px] whitespace-nowrap" data-node-id="320:3816">
                              Pay £0 now
                            </p>
                          </div>
                          <div className="content-stretch flex flex-col items-start pt-[4px] relative shrink-0 w-full" data-node-id="320:3817" data-name="Container:margin">
                            <div className="h-[18px] relative shrink-0 w-full" data-node-id="320:3818" data-name="Container">
                              <p className="[word-break:break-word] absolute font-['Airbnb_Cereal_VF:Regular'] leading-[18px] left-0 not-italic text-[#6c6c6c] text-[14px] top-[-1px] tracking-[-0.1504px] whitespace-nowrap" data-node-id="320:3819">{`£340.91 charged on 13 Jan 2027. No extra fees. `}</p>
                              <div className="absolute h-[18px] left-[301.72px] rounded-[4px] top-0 w-[62.063px]" data-node-id="320:3820" data-name="Button - Learn more about Pay Less Up Front">
                                <p className="[text-underline-position:from-font] [word-break:break-word] absolute decoration-from-font decoration-solid font-['Pretendard:Medium'] leading-[18px] left-0 not-italic text-[#6c6c6c] text-[14px] top-[-1px] tracking-[-0.1504px] underline whitespace-nowrap" data-node-id="320:3821">
                                  More info
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="content-stretch flex h-full items-start relative shrink-0" data-node-id="320:3822" data-name="Container">
                          <RadioButton className="relative shrink-0 size-[24px]" label="Pay £0 now" onSelect={() => setPaymentChoice("later")} selected={paymentChoice === "later"} />
                        </div>
                      </div>
                    </div>
                    <div className="border-[#ebebeb] border-b border-solid h-px relative shrink-0 w-full" data-node-id="320:3824" data-name="Container" />
                    <div className="content-stretch flex flex-col items-start py-[16px] relative shrink-0 w-full" data-node-id="320:3825" data-name="Container">
                      <div className="content-stretch flex gap-[16px] h-[60px] items-start relative rounded-[1px] shrink-0 w-full" data-node-id="320:3826" data-name="Label">
                        <div className="content-stretch flex flex-[452_0_0] flex-col h-full items-start justify-center min-w-px relative" data-node-id="320:3827" data-name="Container">
                          <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="320:3828" data-name="Container">
                            <p className="[word-break:break-word] font-['Airbnb_Cereal_VF:Regular'] leading-[20px] not-italic relative shrink-0 text-[#222] text-[16px] tracking-[-0.3125px] whitespace-nowrap" data-node-id="320:3829">
                              Pay in 3 payments with Klarna
                            </p>
                          </div>
                          <div className="content-stretch flex flex-col items-start pt-[4px] relative shrink-0 w-full" data-node-id="320:3830" data-name="Container:margin">
                            <div className="h-[36px] relative shrink-0 w-full" data-node-id="320:3831" data-name="Container">
                              <p className="[word-break:break-word] absolute font-['Airbnb_Cereal_VF:Regular'] leading-[18px] left-0 not-italic text-[#6c6c6c] text-[14px] top-[-1px] tracking-[-0.1504px] w-[452px]" data-node-id="320:3832">{`3 payments of £113.63 each (0% APR). 18+, T&C apply, Credit subject to status. `}</p>
                              <div className="absolute h-[18px] left-[63.3px] rounded-[4px] top-[18px] w-[62.063px]" data-node-id="320:3833" data-name="Button - Learn more about Pay Less Up Front">
                                <p className="[text-underline-position:from-font] [word-break:break-word] absolute decoration-from-font decoration-solid font-['Pretendard:Medium'] leading-[18px] left-0 not-italic text-[#6c6c6c] text-[14px] top-[-1px] tracking-[-0.1504px] underline whitespace-nowrap" data-node-id="320:3834">
                                  More info
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="content-stretch flex h-full items-start relative shrink-0" data-node-id="320:3835" data-name="Container">
                          <RadioButton className="relative shrink-0 size-[24px]" label="Pay in 3 payments with Klarna" onSelect={() => setPaymentChoice("klarna")} selected={paymentChoice === "klarna"} />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex h-[64px] items-start justify-end pt-[16px] relative shrink-0 w-[492px]" data-node-id="320:3837" data-name="Container">
                <button className="bg-[#222] content-stretch flex items-center justify-center px-[24px] py-[16px] relative rounded-[8px] shrink-0" data-node-id="320:3838" data-name="Secondary Buttons" onClick={() => setMessage("Thanks! This is a demo. No payment was made.")} type="button">
                  <p className="[word-break:break-word] font-['SF_Pro:Semibold'] font-[590] leading-[normal] relative shrink-0 text-[13px] text-white whitespace-nowrap" data-node-id="I320:3838;238:2224" style={{ fontVariationSettings: '"wdth" 100' }}>
                    Next
                  </p>
                </button>
              </div>
            </div>
            <div className="border border-[#ddd] border-solid content-stretch flex flex-col items-start p-[24px] relative rounded-[20px] shrink-0 w-[540px]" data-node-id="320:3839" data-name="Container">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="320:3840" data-name="Heading 2">
                <p className="[word-break:break-word] font-['Airbnb_Cereal_VF:Semi_Bold'] leading-[24px] not-italic relative shrink-0 text-[#222] text-[18px] tracking-[-0.6195px] whitespace-nowrap" data-node-id="320:3841">
                  2. Add a payment method
                </p>
              </div>
            </div>
            <div className="border border-[#ddd] border-solid content-stretch flex flex-col items-start p-[24px] relative rounded-[20px] shrink-0 w-[540px]" data-node-id="320:3842" data-name="Container">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="320:3843" data-name="Heading 2">
                <p className="[word-break:break-word] font-['Airbnb_Cereal_VF:Semi_Bold'] leading-[24px] not-italic relative shrink-0 text-[#222] text-[18px] tracking-[-0.6195px] whitespace-nowrap" data-node-id="320:3844">
                  3. Review your reservation
                </p>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col h-full items-start relative shrink-0 w-[390px]" data-node-id="320:3845" data-name="Container">
            <div className="border border-[#ddd] border-solid gap-x-[16px] gap-y-[16px] grid grid-cols-[_340px] grid-rows-[________103px_40px_1px_44px_1px_44px_1px_123px] h-[519px] p-[24px] relative rounded-[24px] shrink-0 w-[390px]" data-node-id="320:3846" data-name="Container">
              <div className="col-1 grid grid-cols-[__119px_221px] grid-rows-[_103px] justify-self-stretch relative row-1 self-stretch shrink-0" data-node-id="320:3847" data-name="Container">
                <div className="col-1 content-stretch flex flex-col items-start justify-self-stretch pr-[16px] relative row-1 self-center shrink-0" data-node-id="320:3848" data-name="Container:margin">
                  <div className="content-stretch flex flex-col items-start overflow-clip relative rounded-[8px] shrink-0 size-[103px]" data-node-id="320:3849" data-name="Container">
                    <div className="h-[103px] relative shrink-0 w-full" data-node-id="320:3850" data-name="Image">
                      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage} />
                    </div>
                  </div>
                </div>
                <div className="col-2 grid grid-cols-[_221px] grid-rows-[__24px_18px] h-[42px] justify-self-stretch relative row-1 self-center shrink-0" data-node-id="320:3851" data-name="Container">
                  <div className="col-1 content-stretch flex flex-col items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-node-id="320:3852" data-name="Heading 2">
                    <p className="[word-break:break-word] font-['Airbnb_Cereal_VF:Semi_Bold'] leading-[24px] not-italic relative shrink-0 text-[#222] text-[18px] tracking-[-0.4395px] whitespace-nowrap" data-node-id="320:3853">
                      STAY 2572
                    </p>
                  </div>
                  <div className="col-1 content-stretch flex flex-col items-center justify-self-stretch pt-[2px] relative row-2 self-stretch shrink-0" data-node-id="320:3854" data-name="Container:margin">
                    <div className="content-stretch flex items-center relative shrink-0 w-[221px]" data-node-id="320:3855" data-name="Container">
                      <div className="content-stretch flex h-[16px] items-center pr-[12px] relative shrink-0 w-[91px]" data-node-id="320:3856" data-name="Text">
                        <div className="content-stretch flex items-center relative shrink-0" data-node-id="320:3857" data-name="Text">
                          <div className="relative shrink-0 size-[12px]" data-node-id="320:3858" data-name="Container">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgContainer} />
                          </div>
                        </div>
                        <div className="content-stretch flex flex-col items-start pl-[4px] relative shrink-0" data-node-id="320:3860" data-name="Text">
                          <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[16px] not-italic relative shrink-0 text-[#222] text-[12px] whitespace-nowrap" data-node-id="320:3861">
                            4.98 (487)
                          </p>
                        </div>
                      </div>
                      <div className="content-stretch flex items-center relative shrink-0" data-node-id="320:3862" data-name="Container">
                        <div className="content-stretch flex flex-col items-start pr-[4px] relative shrink-0" data-node-id="320:3863" data-name="Container">
                          <div className="relative shrink-0 size-[12px]" data-node-id="320:3864" data-name="Container">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgContainer1} />
                          </div>
                        </div>
                        <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="320:3866" data-name="Container">
                          <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[16px] not-italic relative shrink-0 text-[#222] text-[12px] whitespace-nowrap" data-node-id="320:3867">
                            Guest favourite
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-1 content-stretch flex flex-col items-start justify-self-stretch relative row-2 self-stretch shrink-0" data-node-id="320:3868" data-name="Container">
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="320:3869" data-name="Container">
                  <p className="[word-break:break-word] font-['Airbnb_Cereal_VF:Semi_Bold'] leading-[18px] not-italic relative shrink-0 text-[#222] text-[14px] tracking-[-0.1504px] whitespace-nowrap" data-node-id="320:3870">
                    Free cancellation
                  </p>
                </div>
                <div className="content-stretch flex flex-col items-start pt-[4px] relative shrink-0 w-full" data-node-id="320:3871" data-name="Container:margin">
                  <div className="h-[18px] relative shrink-0 w-full" data-node-id="320:3872" data-name="Container">
                    <p className="[word-break:break-word] absolute font-['Airbnb_Cereal_VF:Regular'] leading-[18px] left-0 not-italic text-[#222] text-[14px] top-[-1px] tracking-[-0.1504px] whitespace-nowrap" data-node-id="320:3873">{`Cancel before 21 January for a full refund. `}</p>
                    <div className="absolute h-[18px] left-[270.8px] rounded-[4px] top-0 w-[64.719px]" data-node-id="320:3874" data-name="Button">
                      <p className="[text-underline-position:from-font] [word-break:break-word] absolute decoration-from-font decoration-solid font-['Pretendard:Medium'] leading-[18px] left-0 not-italic text-[#222] text-[14px] top-[-1px] tracking-[-0.1504px] underline whitespace-nowrap" data-node-id="320:3875">
                        Full policy
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="border-[#ebebeb] border-b border-solid col-1 justify-self-start relative row-3 self-stretch shrink-0 w-[340px]" data-node-id="320:3876" data-name="Container" />
              <div className="col-1 justify-self-stretch relative row-4 self-stretch shrink-0" data-node-id="320:3877" data-name="Container">
                <div className="absolute h-[32px] left-[264.06px] opacity-0 top-0 w-[75.938px]" data-node-id="320:3878" data-name="Container">
                  <div className="absolute bg-[var(--fills---vibrant-\(use-plus-lighter-\|-darker\)\/tertiary,#f2f2f2)] h-[32px] left-0 opacity-0 rounded-[8px] top-0 w-[75.938px]" data-node-id="320:3879" data-name="Button">
                    <div className="absolute h-[16px] left-[16px] opacity-0 top-[8px] w-[43.938px]" data-node-id="320:3880" data-name="Text">
                      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Pretendard:Medium'] leading-[16px] left-[22.5px] not-italic text-[#222] text-[12px] text-center top-[-1px] whitespace-nowrap" data-node-id="320:3881">
                        Change
                      </p>
                    </div>
                  </div>
                </div>
                <div className="absolute content-stretch flex flex-col items-start left-0 top-0 w-[340px]" data-node-id="320:3882" data-name="Container">
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="320:3883" data-name="Container">
                    <p className="[word-break:break-word] font-['Airbnb_Cereal_VF:Semi_Bold'] leading-[18px] not-italic relative shrink-0 text-[#222] text-[14px] tracking-[-0.1504px] whitespace-nowrap" data-node-id="320:3884">
                      Dates
                    </p>
                  </div>
                  <div className="content-stretch flex flex-col h-[26px] items-start pt-[8px] relative shrink-0 w-[340px]" data-node-id="320:3885" data-name="Container">
                    <p className="[word-break:break-word] font-['Airbnb_Cereal_VF:Regular'] leading-[18px] not-italic relative shrink-0 text-[#222] text-[14px] tracking-[-0.1504px] whitespace-nowrap" data-node-id="320:3886">
                      22–24 Jan 2027
                    </p>
                  </div>
                </div>
                <div className="absolute bg-[var(--fills---vibrant-\(use-plus-lighter-\|-darker\)\/tertiary,#f2f2f2)] h-[32px] left-[264.06px] rounded-[8px] top-0 w-[75.938px]" data-node-id="320:3887" data-name="Button">
                  <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Pretendard:Medium'] leading-[16px] left-[38.5px] not-italic text-[#222] text-[12px] text-center top-[7px] whitespace-nowrap" data-node-id="320:3888">
                    Change
                  </p>
                </div>
              </div>
              <div className="border-[#ebebeb] border-b border-solid col-1 justify-self-start relative row-5 self-stretch shrink-0 w-[340px]" data-node-id="320:3889" data-name="Container" />
              <div className="col-1 justify-self-stretch relative row-6 self-stretch shrink-0" data-node-id="320:3890" data-name="Container">
                <div className="absolute h-[32px] left-[264.06px] opacity-0 top-0 w-[75.938px]" data-node-id="320:3891" data-name="Container">
                  <div className="absolute bg-[var(--fills---vibrant-\(use-plus-lighter-\|-darker\)\/tertiary,#f2f2f2)] h-[32px] left-0 opacity-0 rounded-[8px] top-0 w-[75.938px]" data-node-id="320:3892" data-name="Button">
                    <div className="absolute h-[16px] left-[16px] opacity-0 top-[8px] w-[43.938px]" data-node-id="320:3893" data-name="Text">
                      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Pretendard:Medium'] leading-[16px] left-[22.5px] not-italic text-[#222] text-[12px] text-center top-[-1px] whitespace-nowrap" data-node-id="320:3894">
                        Change
                      </p>
                    </div>
                  </div>
                </div>
                <div className="absolute content-stretch flex flex-col items-start left-0 top-0 w-[340px]" data-node-id="320:3895" data-name="Container">
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="320:3896" data-name="Container">
                    <p className="[word-break:break-word] font-['Airbnb_Cereal_VF:Semi_Bold'] leading-[18px] not-italic relative shrink-0 text-[#222] text-[14px] tracking-[-0.1504px] whitespace-nowrap" data-node-id="320:3897">
                      Guests
                    </p>
                  </div>
                  <div className="content-stretch flex flex-col h-[26px] items-start pt-[8px] relative shrink-0 w-[340px]" data-node-id="320:3898" data-name="Container">
                    <p className="[word-break:break-word] font-['Airbnb_Cereal_VF:Regular'] leading-[18px] not-italic relative shrink-0 text-[#222] text-[14px] tracking-[-0.1504px] whitespace-nowrap" data-node-id="320:3899">
                      1 adult
                    </p>
                  </div>
                </div>
                <div className="absolute bg-[var(--fills---vibrant-\(use-plus-lighter-\|-darker\)\/tertiary,#f2f2f2)] h-[32px] left-[264.06px] rounded-[8px] top-0 w-[75.938px]" data-node-id="320:3900" data-name="Button">
                  <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Pretendard:Medium'] leading-[16px] left-[38.5px] not-italic text-[#222] text-[12px] text-center top-[7px] whitespace-nowrap" data-node-id="320:3901">
                    Change
                  </p>
                </div>
              </div>
              <div className="border-[#ebebeb] border-b border-solid col-1 justify-self-start relative row-7 self-stretch shrink-0 w-[340px]" data-node-id="320:3902" data-name="Container" />
              <div className="col-1 content-stretch flex flex-col items-start justify-self-stretch relative row-8 self-stretch shrink-0" data-node-id="320:3903" data-name="Container">
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="320:3904" data-name="Heading 2">
                  <p className="[word-break:break-word] font-['Airbnb_Cereal_VF:Semi_Bold'] leading-[18px] not-italic relative shrink-0 text-[#222] text-[14px] tracking-[-0.1504px] whitespace-nowrap" data-node-id="320:3905">
                    Price details
                  </p>
                </div>
                <div className="content-stretch flex flex-col h-[105px] items-start pt-[8px] relative shrink-0 w-[340px]" data-node-id="320:3906" data-name="Container">
                  <div className="content-stretch flex items-start justify-between relative shrink-0 w-full" data-node-id="320:3907" data-name="Container">
                    <p className="[word-break:break-word] font-['Airbnb_Cereal_VF:Regular'] leading-[18px] not-italic relative shrink-0 text-[#222] text-[14px] tracking-[-0.1504px] whitespace-nowrap" data-node-id="320:3908">
                      2 nights x £170.46
                    </p>
                    <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="320:3909" data-name="Container">
                      <p className="[word-break:break-word] font-['Airbnb_Cereal_VF:Regular'] leading-[18px] not-italic relative shrink-0 text-[#222] text-[14px] tracking-[-0.1504px] whitespace-nowrap" data-node-id="320:3910">
                        £340.91
                      </p>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col items-start pt-[16px] relative shrink-0 w-full" data-node-id="320:3911" data-name="Container:margin">
                    <div className="border-[#ddd] border-b border-solid h-px relative shrink-0 w-full" data-node-id="320:3912" data-name="Container" />
                  </div>
                  <div className="content-stretch flex h-[34px] items-start justify-between pt-[16px] relative shrink-0 w-[340px]" data-node-id="320:3913" data-name="Container">
                    <div className="content-stretch flex h-full items-start relative shrink-0" data-node-id="320:3914" data-name="Container">
                      <p className="[word-break:break-word] font-['Airbnb_Cereal_VF:Semi_Bold'] leading-[18px] not-italic relative shrink-0 text-[#222] text-[14px] tracking-[-0.1504px] whitespace-nowrap" data-node-id="320:3915">
                        Total
                      </p>
                      <div className="content-stretch flex h-full items-start pl-[4px] relative shrink-0" data-node-id="320:3916" data-name="Text:margin">
                        <div className="grid grid-cols-[_27.91px] grid-rows-[_18px] h-[18px] relative shrink-0 w-[27.906px]" data-node-id="320:3917" data-name="Text">
                          <div className="col-1 justify-self-stretch relative row-1 self-stretch shrink-0" data-node-id="320:3918" data-name="Container">
                            <div className="absolute h-[18px] left-0 rounded-[4px] top-0 w-[27.906px]" data-node-id="320:3919" data-name="Button - Current currency: GBP. Change payment currency">
                              <p className="[text-underline-position:from-font] [word-break:break-word] absolute decoration-from-font decoration-solid font-['Pretendard:Medium'] leading-[18px] left-0 not-italic text-[#222] text-[14px] top-[-1px] tracking-[-0.1504px] underline whitespace-nowrap" data-node-id="320:3920">
                                GBP
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-col h-full items-start relative shrink-0" data-node-id="320:3921" data-name="Container">
                      <p className="[word-break:break-word] font-['Airbnb_Cereal_VF:Semi_Bold'] leading-[18px] not-italic relative shrink-0 text-[#222] text-[14px] tracking-[-0.1504px] whitespace-nowrap" data-node-id="320:3922">
                        £340.91
                      </p>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col items-start pt-[8px] relative shrink-0 w-full" data-node-id="320:3923" data-name="Container:margin">
                    <div className="h-[20px] relative shrink-0 w-full" data-node-id="320:3924" data-name="Container">
                      <div className="absolute h-[18px] left-0 rounded-[4px] top-px w-[110.453px]" data-node-id="320:3925" data-name="Button">
                        <p className="[text-underline-position:from-font] [word-break:break-word] absolute decoration-from-font decoration-solid font-['Pretendard:Medium'] leading-[18px] left-0 not-italic text-[#222] text-[14px] top-[-1px] tracking-[-0.1504px] underline whitespace-nowrap" data-node-id="320:3926">
                          Price breakdown
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="content-stretch flex flex-col items-start pt-[24px] relative shrink-0 w-full" data-node-id="320:3927" data-name="Container:margin">
              <div className="bg-[#fbeff8] content-stretch flex h-[48px] items-center justify-center p-[12px] relative rounded-[12px] shrink-0 w-full" data-node-id="320:3928" data-name="Container">
                <div className="content-stretch flex flex-col h-[16px] items-start relative shrink-0 w-[40px]" data-node-id="320:3929" data-name="Container:margin">
                  <div className="absolute content-stretch flex flex-col items-start left-0 size-[32px] top-[-8px]" data-node-id="320:3930" data-name="Container">
                    <div className="h-[36px] relative shrink-0 w-full" data-node-id="320:3931" data-name="Container">
                      <div className="absolute left-0 overflow-clip size-[32px] top-0" data-node-id="320:3932" data-name="Icon">
                        <div className="absolute contents inset-0" data-node-id="320:3933" data-name="Clip path group">
                          <div className="absolute contents inset-[0.02%]" data-node-id="320:3936" data-name="l_d_45">
                            <div className="absolute contents inset-[56.59%_24.77%_16.43%_33.31%]" data-node-id="320:3937" data-name="l_d_1880">
                              <div className="absolute inset-[56.59%_24.77%_16.43%_33.31%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-10.658px_-18.108px] mask-size-[32px_32px] opacity-20" data-node-id="320:3938" style={{ maskImage: `url("${imgLD1891}")` }} data-name="l_d_1891">
                                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLD1892} />
                              </div>
                            </div>
                            <div className="absolute contents inset-[56.03%_28.5%_16.99%_29.58%]" data-node-id="320:3940" data-name="l_d_1867">
                              <div className="absolute inset-[56.03%_28.5%_16.99%_29.58%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-9.464px_-17.929px] mask-size-[32px_32px] opacity-30" data-node-id="320:3941" style={{ maskImage: `url("${imgLD1891}")` }} data-name="l_d_1878">
                                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLD1878} />
                              </div>
                            </div>
                            <div className="absolute contents inset-[56.59%_24.77%_16.43%_33.31%]" data-node-id="320:3943" data-name="l_d_1854">
                              <div className="absolute inset-[56.59%_24.77%_16.43%_33.31%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-10.658px_-18.108px] mask-size-[32px_32px] opacity-20" data-node-id="320:3944" style={{ maskImage: `url("${imgLD1891}")` }} data-name="l_d_1865">
                                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLD1892} />
                              </div>
                            </div>
                            <div className="absolute contents inset-[0.02%]" data-node-id="320:3946" data-name="Clip path group">
                              <div className="absolute contents inset-[0.02%]" data-node-id="320:3949" data-name="l_d_48">
                                <div className="absolute contents inset-[0.02%]" data-node-id="320:3950" data-name="Clip path group" />
                                <div className="absolute contents inset-[0.02%]" data-node-id="320:3972" data-name="Clip path group" />
                                <div className="absolute contents inset-[0.02%]" data-node-id="320:4006" data-name="Clip path group" />
                                <div className="absolute contents inset-[0.02%]" data-node-id="320:4040" data-name="Clip path group" />
                                <div className="absolute contents inset-[0.02%]" data-node-id="320:4074" data-name="Clip path group" />
                                <div className="absolute contents inset-[0.02%]" data-node-id="320:4108" data-name="Clip path group" />
                                <div className="absolute contents inset-[0.02%]" data-node-id="320:4142" data-name="Clip path group" />
                                <div className="absolute contents inset-[0.02%]" data-node-id="320:4176" data-name="Clip path group" />
                                <div className="absolute contents inset-[0.02%]" data-node-id="320:4210" data-name="Clip path group">
                                  <div className="absolute contents inset-[17.31%_18.34%_16.41%_18.23%]" data-node-id="320:4213" data-name="l_d_234">
                                    <div className="absolute contents inset-[17.31%_18.34%_16.48%_50.17%]" data-node-id="320:4214" data-name="l_d_386">
                                      <div className="absolute inset-[17.31%_18.34%_16.48%_50.17%] mask-position-[-16.056px_-5.541px,_-16.049px_-5.534px,_-16.049px_-5.534px] mask-size-[32px_32px,_31.986px_31.986px,_31.986px_31.986px]" data-node-id="320:4215" style={{ maskImage: `url("${imgLD1891}"), url("${imgLD390}"), url("${imgLD390}")` }} data-name="l_d_390">
                                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLD391} />
                                      </div>
                                    </div>
                                    <div className="absolute contents inset-[17.31%_34.4%_16.41%_32.44%]" data-node-id="320:4220" data-name="l_d_330">
                                      <div className="absolute inset-[17.31%_34.4%_16.41%_32.44%] mask-position-[-10.382px_-5.541px,_-10.375px_-5.534px,_-10.375px_-5.534px] mask-size-[32px_32px,_31.986px_31.986px,_31.986px_31.986px]" data-node-id="320:4221" style={{ maskImage: `url("${imgLD1891}"), url("${imgLD390}"), url("${imgLD390}")` }} data-name="l_d_334">
                                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLD334} />
                                      </div>
                                    </div>
                                    <div className="absolute contents inset-[17.36%_50.12%_16.45%_18.23%]" data-node-id="320:4223" data-name="l_d_304">
                                      <div className="absolute inset-[17.36%_50.12%_16.45%_18.23%] mask-position-[-5.835px_-5.557px,_-5.828px_-5.55px,_-5.828px_-5.55px] mask-size-[32px_32px,_31.986px_31.986px,_31.986px_31.986px]" data-node-id="320:4224" style={{ maskImage: `url("${imgLD1891}"), url("${imgLD390}"), url("${imgLD390}")` }} data-name="l_d_308">
                                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLD308} />
                                      </div>
                                    </div>
                                    <div className="absolute contents inset-[17.31%_33.1%_16.51%_50.3%]" data-node-id="320:4226" data-name="l_d_286">
                                      <div className="absolute contents inset-[17.31%_33.1%_16.51%_50.3%]" data-node-id="320:4227" data-name="l_d_290">
                                        <div className="absolute inset-[17.31%_33.1%_16.51%_50.3%] mask-position-[-16.096px_-5.541px,_-16.089px_-5.534px,_-16.089px_-5.534px] mask-size-[32px_32px,_31.986px_31.986px,_31.986px_31.986px] opacity-60" data-node-id="320:4228" style={{ maskImage: `url("${imgLD1891}"), url("${imgLD390}"), url("${imgLD390}")` }} data-name="Mask group">
                                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgMaskGroup} />
                                        </div>
                                      </div>
                                    </div>
                                    <div className="absolute contents inset-[17.31%_50.32%_16.51%_31.03%]" data-node-id="320:4241" data-name="l_d_240">
                                      <div className="absolute inset-[17.31%_50.32%_16.51%_31.03%] mask-position-[-9.929px_-5.541px,_-9.921px_-5.534px,_-9.921px_-5.534px] mask-size-[32px_32px,_31.986px_31.986px,_31.986px_31.986px] opacity-60" data-node-id="320:4242" style={{ maskImage: `url("${imgLD1891}"), url("${imgLD390}"), url("${imgLD390}")` }} data-name="l_d_244">
                                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLD244} />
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
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="320:4244" data-name="Text">
                  <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[18px] not-italic relative shrink-0 text-[#222] text-[14px] tracking-[-0.1504px] whitespace-nowrap" data-node-id="320:4245">
                    Rare find! This place is usually booked
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {message ? (
        <div className="absolute left-0 top-[770px] rounded-[8px] bg-[#e8f5eb] px-[16px] py-[12px] text-[14px] text-[#222]" role="status">
          {message}
        </div>
      ) : null}
    </div>
  );
}
