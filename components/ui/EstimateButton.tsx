import Link from "next/link";

export default function EstimateButton({
  className = "btn-primary",
  label = "Request an Estimate",
  service,
}: {
  className?: string;
  label?: string;
  service?: string;
}) {
  const href = service ? `/contact?service=${encodeURIComponent(service)}#estimate` : "/contact#estimate";
  return (
    <Link href={href} className={className} data-cta="estimate">
      {label}
      <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M4 10h11M11 5l5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </Link>
  );
}
