// ds-page-plan: docs/plans/pages/WeekendStays.md a153c94b97a28d478155d81e70aa1a26918971c02bb7c5296ee9d512e19645f1
import ExactListingActions from "../figma-exact/ExactListingActions";
import ExactListingFooter from "../figma-exact/ExactListingFooter";
import ExactListingGallery from "../figma-exact/ExactListingGallery";
import ExactListingMain from "../figma-exact/ExactListingMain";
import ExactListingNav from "../figma-exact/ExactListingNav";
import ExactListingSave from "../figma-exact/ExactListingSave";
import ExactListingTitle from "../figma-exact/ExactListingTitle";
import "./ListingPage.css";

export default function ListingPage() {
  return (
    <main className="page-Listing">
      <div className="page-Listing__nav"><ExactListingNav /></div>
      <div className="page-Listing__title"><ExactListingTitle /></div>
      <div className="page-Listing__share"><ExactListingActions /></div>
      <div className="page-Listing__save"><ExactListingSave /></div>
      <div className="page-Listing__gallery"><ExactListingGallery /></div>
      <div className="page-Listing__main"><ExactListingMain /></div>
      <div className="page-Listing__footer"><ExactListingFooter /></div>
    </main>
  );
}
