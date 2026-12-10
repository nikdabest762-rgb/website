import Link from "next/link";
import CallButton from "./CallButton";

/** Sticky bottom call / estimate bar on small screens. */
export default function MobileActionBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-ink/90 p-3 backdrop-blur-xl lg:hidden" style={{ paddingBottom: "max(.75rem, env(safe-area-inset-bottom))" }}>
      <div className="grid grid-cols-2 gap-2">
        <CallButton short className="btn-ghost !py-3" />
        <Link href="/contact?service=chimney-sweep#estimate" className="btn-primary !py-3">Book Service</Link>
      </div>
    </div>
  );
}
