// ds-page-plan: docs/plans/pages/WeekendStays.md a153c94b97a28d478155d81e70aa1a26918971c02bb7c5296ee9d512e19645f1
import ExactBookingFooter from "../figma-exact/ExactBookingFooter";
import ExactBookingMain from "../figma-exact/ExactBookingMain";
import ExactBookingNav from "../figma-exact/ExactBookingNav";
import "./BookingPage.css";

export default function BookingPage() {
  return (
    <main className="page-Booking">
      <div className="page-Booking__nav"><ExactBookingNav /></div>
      <div className="page-Booking__main"><ExactBookingMain /></div>
      <div className="page-Booking__footer"><ExactBookingFooter /></div>
    </main>
  );
}
