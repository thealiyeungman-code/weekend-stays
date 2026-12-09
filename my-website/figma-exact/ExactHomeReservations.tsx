const reservationIds = [3362471, 3362472, 3362473, 3362474] as const;

export default function ExactHomeReservations() {
  return (
    <div
      className="content-stretch flex gap-[23px] items-center relative size-full"
      data-node-id="320:3054"
      data-name="Your reservations"
    >
      {reservationIds.map((reservationId) => (
        <article
          className="bg-white content-stretch drop-shadow-[0px_6px_8px_rgba(0,0,0,0.12)] flex items-start p-[24px] relative rounded-[12px] shrink-0 w-[361px]"
          data-node-id={`${String(reservationId).slice(0, 3)}:${String(reservationId).slice(3)}`}
          data-name="Callouts"
          key={reservationId}
        >
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[24px] items-start min-w-px relative">
            <p
              className="[word-break:break-word] font-['SF_Pro:Semibold'] font-[590] leading-[normal] relative shrink-0 text-[#222] text-[18px] w-full"
              style={{ fontVariationSettings: '"wdth" 100' }}
            >
              Your reservation
            </p>
            <div className="content-stretch flex gap-[16px] items-start relative shrink-0 w-full">
              <div className="bg-[#ddd] h-[72px] relative rounded-[12px] shrink-0 w-[108px]" />
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start leading-[normal] min-w-px relative whitespace-nowrap">
                <p
                  className="font-['SF_Pro:Semibold'] font-[590] relative shrink-0 text-[#c13515] text-[12px]"
                  style={{ fontVariationSettings: '"wdth" 100' }}
                >
                  CANCELED
                </p>
                <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 text-[#222]">
                  <p
                    className="font-['SF_Pro:Semibold'] font-[590] relative shrink-0 text-[16px]"
                    style={{ fontVariationSettings: '"wdth" 100' }}
                  >
                    tiny house, tiny farm
                  </p>
                  <p
                    className="font-['SF_Pro:Regular'] font-normal relative shrink-0 text-[12px]"
                    style={{ fontVariationSettings: '"wdth" 100' }}
                  >
                    Reservation code: XMPQKAPZ6D
                  </p>
                </div>
              </div>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
