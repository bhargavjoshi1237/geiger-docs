"use client";

import React, { useMemo } from "react";
import { ArrowLeft } from "lucide-react";

import { MainScreenWrapper } from "@/components/internal/shared/screen_wrappers";
import { EditorSectionHeader, StatusPill } from "@/components/internal/shared/screen_kit";
import { cn } from "@/lib/utils";
import { useWorkspaceUrl } from "@/lib/hooks/use-workspace-url";

// Ported from geiger-events' editor shell so detail screens share one frame across the suite.

// Back link + title + status + meta + actions. Every editor screen's header.
export function EditorHeader({ back, title, status, statusMap, badges, meta, actions, className }) {
  return (
    <div className={cn("border-b border-border pb-6", className)}>
      {back ? (
        <button
          type="button"
          onClick={back.onClick}
          className="mb-2 inline-flex items-center gap-1.5 text-sm font-medium text-text-secondary transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          {back.label}
        </button>
      ) : null}
      {/* Actions align to the title row so a header without meta doesn't float them up. */}
      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div className="min-w-0 flex-1">
          {title || status ? (
            <div className="flex min-h-9 flex-wrap items-center gap-2.5">
              {typeof title === "string" ? (
                <h1 className="text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
                  {title}
                </h1>
              ) : (
                title
              )}
              {status && statusMap ? <StatusPill status={status} map={statusMap} /> : null}
              {badges}
            </div>
          ) : null}
          {meta ? (
            <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-medium text-muted-foreground">
              {meta}
            </div>
          ) : null}
        </div>
        {actions ? (
          <div className="flex min-h-9 shrink-0 flex-wrap items-center gap-2">{actions}</div>
        ) : null}
      </div>
    </div>
  );
}

function NavItem({ item, active, onSelect }) {
  const Icon = item.icon;
  const isActive = active === item.key;
  return (
    <button
      type="button"
      aria-current={isActive ? "page" : undefined}
      onClick={() => onSelect(item.key)}
      className={cn(
        "flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-sm transition-colors",
        isActive
          ? "bg-surface-card font-medium text-foreground dark:text-white"
          : "text-muted-foreground hover:bg-surface-subtle hover:text-foreground",
      )}
    >
      {Icon ? (
        <Icon
          className={cn(
            "h-4 w-4 shrink-0",
            isActive ? "text-foreground dark:text-white" : "text-text-secondary",
          )}
        />
      ) : null}
      <span className="truncate">{item.label}</span>
    </button>
  );
}

// Section nav to the right of the editor body (stacks above it on small screens).
function EditorNav({ groups, active, onSelect, fullHeight }) {
  return (
    <aside className={cn("order-1 lg:order-2", fullHeight && "lg:flex lg:min-h-0 lg:flex-col")}>
      <nav
        aria-label="Editor sections"
        className={cn(
          "lg:overflow-y-auto lg:pr-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
          fullHeight ? "lg:min-h-0 lg:flex-1" : "lg:sticky lg:top-0",
        )}
      >
        {groups.map((group, index) => (
          <div key={group.group || index} className={cn(index > 0 && (group.group ? "mt-5" : "mt-0.5"))}>
            {group.group ? (
              <p className="mb-1.5 px-3 text-[10px] font-semibold uppercase tracking-wider text-text-tertiary">
                {group.group}
              </p>
            ) : null}
            <div className="space-y-0.5">
              {group.items.map((item) => (
                <NavItem key={item.key} item={item} active={active} onSelect={onSelect} />
              ))}
            </div>
          </div>
        ))}
      </nav>
    </aside>
  );
}

// Accepts flat items or [{ group, items }] and always yields groups.
function toGroups(nav) {
  if (!nav?.length) return [];
  return nav[0]?.items ? nav : [{ group: null, items: nav }];
}

// Editor body: content on the left, section nav on the right; the active section lives in `?section=`.
export function EditorSections({
  nav,
  sectionAction,
  fullHeight = false,
  defaultSection,
  children,
  className,
}) {
  const { section, setSection } = useWorkspaceUrl();
  const groups = useMemo(() => toGroups(nav), [nav]);
  const items = useMemo(() => groups.flatMap((g) => g.items), [groups]);
  const fallback = defaultSection || items[0]?.key;
  const activeItem = items.find((i) => i.key === section) || items.find((i) => i.key === fallback);
  const active = activeItem?.key;

  return (
    <div
      className={cn(
        "grid grid-cols-1 gap-8 lg:grid-cols-[1fr_260px]",
        fullHeight && "lg:min-h-0 lg:flex-1 lg:grid-rows-1",
        className,
      )}
    >
      <div
        className={cn(
          "order-2 min-w-0 lg:order-1",
          fullHeight && "scrollbar-subtle lg:min-h-0 lg:overflow-y-auto lg:pr-2",
        )}
      >
        {activeItem && !activeItem.ownHeader ? (
          <EditorSectionHeader
            title={activeItem.label}
            description={activeItem.desc}
            action={sectionAction}
            className="mb-5"
          />
        ) : null}
        {typeof children === "function" ? children({ active, activeItem, setActive: setSection }) : children}
      </div>

      <EditorNav groups={groups} active={active} onSelect={setSection} fullHeight={fullHeight} />
    </div>
  );
}

// Editor screen: header on top, EditorSections below; fullHeight pins the header and scrolls nav and body in place.
export function EditorShell({
  back,
  title,
  status,
  statusMap,
  badges,
  meta,
  actions,
  after,
  fullHeight = true,
  className,
  ...sectionsProps
}) {
  return (
    <MainScreenWrapper
      className={cn(
        fullHeight && "lg:flex lg:h-full lg:flex-col lg:gap-6 lg:space-y-0 lg:overflow-hidden lg:py-0",
        className,
      )}
    >
      <EditorHeader
        back={back}
        title={title}
        status={status}
        statusMap={statusMap}
        badges={badges}
        meta={meta}
        actions={actions}
        className={fullHeight ? "lg:shrink-0" : undefined}
      />

      <EditorSections fullHeight={fullHeight} {...sectionsProps} />

      {after}
    </MainScreenWrapper>
  );
}

export default EditorShell;
