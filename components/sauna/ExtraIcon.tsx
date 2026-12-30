import type { ReactNode } from "react";
import type { ExtraIcon as Name } from "@/lib/saunas";

const paths: Record<Name, ReactNode> = {
  hat: <><path d="M12 32c-1-14 4-22 12-24 8 2 13 10 12 24" /><path d="M8 31c10 5 22 5 32 0l1 6c-11 5-23 5-34 0z" /><path d="M24 8c-1-3 1-4 2-5" /></>,
  bucket: <><path d="M10 20h24l-3 21H13z" /><path d="M11 27h22M12 35h20M12 20c3-14 17-14 20 0M29 22L42 9" /></>,
  gauge: <><circle cx="24" cy="24" r="17" /><path d="M24 24l7-8M13 28a12 12 0 0 1 22-9" /><circle cx="24" cy="24" r="2" /></>,
  timer: <><path d="M13 6h22M13 42h22M15 6c0 10 9 12 9 18s-9 8-9 18M33 6c0 10-9 12-9 18s9 8 9 18" /><path d="M19 38c2-4 8-4 10 0" /></>,
  backrest: <><path d="M12 6v36M36 6v36M8 13h32M8 21h32M8 29h32M8 37h32" /></>,
  light: <><path d="M6 16h36v7H6z" /><path d="M12 29l-3 9M20 29l-1 11M28 29l1 11M36 29l3 9" /></>,
  scent: <><path d="M18 17h12v5l4 6v14H14V28l4-6zM20 7h8v10h-8z" /><path d="M24 29c5 4 4 8 0 9-4-1-5-5 0-9z" /></>,
  stones: <><ellipse cx="15" cy="34" rx="10" ry="7" /><ellipse cx="34" cy="34" rx="9" ry="7" /><ellipse cx="25" cy="21" rx="10" ry="7" /></>,
  towel: <><path d="M10 8h28v32H10zM10 31h28M10 35h28" /><path d="M14 40v3M20 40v3M27 40v3M34 40v3" /></>,
};

export default function ExtraIcon({ name }: { name: Name }) {
  return (
    <svg viewBox="0 0 48 48" className="h-11 w-11 text-flame" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  );
}
