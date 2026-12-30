import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { MenuItem, MenuSection, NavMenu } from "./menu-data";

export function PendingBadge() {
  return (
    <span className="shrink-0 rounded-full border border-nav-badge bg-white px-2 py-0.5 text-[11px] font-bold leading-4 text-nav-pending">
      Pending
    </span>
  );
}

const rowClass = "flex min-h-10 items-center justify-between whitespace-nowrap rounded-md px-2.5 text-base";

function MenuRow({ entry, onNavigate }: { entry: MenuItem; onNavigate: () => void }) {
  if (!entry.href) {
    return (
      <span className={`${rowClass} gap-6 text-nav-pending`}>
        {entry.label}
        <PendingBadge />
      </span>
    );
  }

  // The featured row gives up its highlight while another row is hovered.
  const highlight = entry.featured
    ? "bg-nav-highlight not-hover:group-has-[a:hover]/panel:bg-transparent not-hover:group-has-[a:hover]/panel:*:opacity-0"
    : "hover:bg-nav-highlight focus-visible:bg-nav-highlight";
  const chevron = entry.featured
    ? ""
    : "opacity-0 group-hover/row:opacity-100 group-focus-visible/row:opacity-100";

  return (
    <Link
      href={entry.href}
      onClick={onNavigate}
      className={`group/row ${rowClass} gap-1 text-nav-title transition-colors ${highlight}`}
    >
      {entry.label}
      <ChevronRight
        aria-hidden
        className={`size-4 shrink-0 text-nav-accent transition-opacity ${chevron}`}
        strokeWidth={2.25}
      />
    </Link>
  );
}

function Section({ section, onNavigate }: { section: MenuSection; onNavigate: () => void }) {
  return (
    <div className="flex-auto border-nav-line px-3.5 not-last:border-r">
      <div className="mb-2 flex items-center gap-3 px-1">
        <span className="flex size-8.5 shrink-0 items-center justify-center rounded-lg bg-nav-highlight">
          <section.icon aria-hidden className="size-5 text-nav-accent" strokeWidth={1.75} />
        </span>
        <h3 className="whitespace-nowrap text-base font-bold text-nav-heading">{section.title}</h3>
      </div>
      <ul>
        {section.items.map((entry) => (
          <li key={entry.label}>
            <MenuRow entry={entry} onNavigate={onNavigate} />
          </li>
        ))}
      </ul>
    </div>
  );
}

type MenuPanelProps = {
  menu: NavMenu;
  id: string;
  /** Distance in px from the panel's left edge to the pointer tip. */
  arrowLeft: number;
  onNavigate: () => void;
};

export default function MenuPanel({ menu, id, arrowLeft, onNavigate }: MenuPanelProps) {
  return (
    <div
      id={id}
      className="group/panel relative rounded-2xl border border-nav-line bg-nav-panel px-2 py-4 font-figtree shadow-[0_10px_24px_0_rgba(46,11,67,0.18)]"
    >
      <span
        aria-hidden
        style={{ left: arrowLeft }}
        className="absolute -top-2 size-4 -translate-x-1/2 rotate-45 rounded-tl-xs border-l border-t border-nav-line bg-nav-panel"
      />
      <div className="flex items-stretch">
        {menu.sections.map((section) => (
          <Section key={section.title} section={section} onNavigate={onNavigate} />
        ))}
      </div>
    </div>
  );
}
