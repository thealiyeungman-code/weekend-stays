// ds-page-plan: docs/plans/pages/WeekendStays.md a153c94b97a28d478155d81e70aa1a26918971c02bb7c5296ee9d512e19645f1
import { useState } from "react";
import ExactHomeFooter from "../figma-exact/ExactHomeFooter";
import ExactHomeHero from "../figma-exact/ExactHomeHero";
import ExactHomeNav from "../figma-exact/ExactHomeNav";
import ExactHomeReservations from "../figma-exact/ExactHomeReservations";
import ExactHomeStays from "../figma-exact/ExactHomeStays";
import "./HomePage.css";

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <main className="page-Home">
      <div className="page-Home__nav"><ExactHomeNav /></div>
      <div className="page-Home__hero">
        <ExactHomeHero searchQuery={searchQuery} onSearchChange={setSearchQuery} />
      </div>
      <div className="page-Home__reservations"><ExactHomeReservations /></div>
      <div className="page-Home__stays"><ExactHomeStays searchQuery={searchQuery} /></div>
      <div className="page-Home__footer"><ExactHomeFooter /></div>
    </main>
  );
}
