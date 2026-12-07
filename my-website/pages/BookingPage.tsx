// ds-page-plan: docs/plans/pages/WeekendStays.md b69c92e40be824487010fc90bf5bc6f0ab42812e861e8e1f0fbda66e6115cfa6
import { useState } from "react";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { Link } from "@/components/Link";
import { Notification } from "@/components/Notification";
import { RadioButton } from "@/components/RadioButton";
import { Text } from "@/components/Text";
import "./BookingPage.css";

export default function BookingPage() {
  const [paymentChoice, setPaymentChoice] = useState("");
  const [nextMessage, setNextMessage] = useState("");
  const handlePaymentChange = (value: string) => setPaymentChoice(value);
  const handleNext = () => {
    setNextMessage("Thanks! This is a demo. No payment was made.");
  };
  return (<main className="page-Booking"><section className="page-Booking__header" data-section="header"><Text key="brand" variant={"title"}>{"Weekend Stays"}</Text><Link key="home-link" href={"/"}>{"Home"}</Link><Link key="listing-link" href={"/listing"}>{"Listing Detail"}</Link><Link key="booking-link" href={"/booking"}>{"Booking Confirmation"}</Link></section><section className="page-Booking__title-row" data-section="title-row"><Text key="booking-title" as={"h1"} variant={"title"}>{"Confirm and pay"}</Text><Link key="back-link" href={"/listing"}>{"Back to listing"}</Link></section><section className="page-Booking__steps" data-section="steps"><Card key="step-one"><Text key="step-one-title" as={"h2"} variant={"title"}>{"1. Choose when to pay"}</Text><RadioButton key="payment-options" label={"Payment timing"} orientation={"vertical"} items={[{"value":"now","label":"Pay £340.91 now"},{"value":"later","label":"Pay £0 now · £340.91 charged on 13 Jan 2027. No extra fees. More info"},{"value":"klarna","label":"Pay in 3 payments with Klarna · 3 payments of £113.63 each (0% APR). 18+, T&C apply, Credit subject to status. More info"}]} selected={paymentChoice} onSelectedChange={handlePaymentChange}></RadioButton><Button key="next-button" variant={"primary"} size={"m"} onClick={handleNext}>{"Next"}</Button></Card><Card key="step-two"><Text key="step-two-title" variant={"body"}>{"2. Add a payment method"}</Text></Card><Card key="step-three"><Text key="step-three-title" variant={"body"}>{"3. Review your reservation"}</Text></Card><Notification key="demo-message" tone={"success"} variant={"inline"} children={nextMessage}></Notification></section><section className="page-Booking__summary" data-section="summary"><Card key="summary-card"><Text key="summary-name" as={"h2"} variant={"title"}>{"STAY 2572"}</Text><Text key="summary-rating" variant={"body-sm"}>{"4.98 (487) · Guest favourite"}</Text><Text key="summary-cancel-title" variant={"body"}>{"Free cancellation"}</Text><Text key="summary-cancel-copy" variant={"body-sm"} tone={"secondary"}>{"Cancel before 21 January for a full refund."}</Text><Text key="summary-dates" variant={"body-sm"}>{"Dates · 22-24 Jan 2027"}</Text><Text key="summary-guests" variant={"body-sm"}>{"Guests · 1 adult"}</Text><Text key="summary-price" variant={"body-sm"}>{"2 nights x £170.46 · £340.91"}</Text><Text key="summary-total" variant={"body"}>{"Total · £340.91"}</Text></Card><Card key="rare-find"><Text key="rare-find-copy" variant={"body"}>{"Rare find! This place is usually booked"}</Text></Card></section><section className="page-Booking__footer" data-section="footer"><Text key="copyright" tone={"secondary"} variant={"body-sm"}>{"© 2026 Airbnb, Inc."}</Text><Link key="footer-home" href={"/"} size={"sm"}>{"Home"}</Link><Link key="footer-listing" href={"/listing"} size={"sm"}>{"Listing Detail"}</Link></section></main>);
}
