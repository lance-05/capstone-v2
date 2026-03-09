import ReqHero     from "./sections/ReqHero";
import RequiredDocs from "./sections/RequiredDocs";
import PermitFees  from "./sections/PermitFees";
import AppGuide    from "./sections/AppGuide";
import Downloads   from "./sections/Downloads";
import NeedHelp    from "./sections/NeedHelp";

export default function Requirements() {
  return (
    <div className="w-full bg-bg overflow-x-hidden">
      <ReqHero />
      <RequiredDocs />
      <PermitFees />
      <AppGuide />
      <Downloads />
      <NeedHelp />
    </div>
  );
}