"use client";

import React, { useState, useEffect } from "react";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  ToggleGroup,
  ToggleGroupItem,
} from "@geiger/ui";
import { useTheme } from "next-themes";
import {
  CircleUserRound,
  Settings,
  Wallet,
  LogOut,
  Moon,
  Sun,
  UsersRound,
  LifeBuoy,
  MessageCircle,
  ShieldCheck,
  BookMarked,
  ExternalLink,
} from "lucide-react";
import { getUser, invalidateUserCache } from "@/lib/supabase/user";
import { createClient } from "@/lib/supabase/client";
import { useOptionalProject } from "@/context/project-context";
import { confirmNavigation, useWorkspaceUrl } from "@/lib/hooks/use-workspace-url";

// Account, organization and billing pages live on the hub (geiger-dash); unset means it serves this origin's root.
const DASH_ORIGIN = (process.env.NEXT_PUBLIC_DASH_ORIGIN || "").replace(/\/+$/, "");

const itemBaseStyle =
  "flex items-center gap-2.5 rounded-md px-2.5 py-2 text-sm cursor-default transition-colors outline-none";

const itemHoverStyle =
  "hover:bg-surface-active focus:bg-surface-active text-muted-foreground hover:text-foreground focus:text-foreground";

const itemStyle = `${itemBaseStyle} ${itemHoverStyle}`;

// Ported from geiger-events' account menu; links leave Docs, so they go through the unsaved-edits guard.
export function ProfileDropdown({ children }) {
  const [user, setUser] = useState(null);
  const { theme, setTheme } = useTheme();
  const project = useOptionalProject()?.project ?? null;
  const { setTab } = useWorkspaceUrl();

  useEffect(() => {
    getUser().then((u) => {
      if (u) setUser(u);
    });
  }, []);

  const pfpUrl = user?.id
    ? `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/pfp/${user.id}/latest.jpg`
    : null;

  const displayName = user?.name || "User";
  const displayEmail = user?.email || "user@email.com";
  const initials = displayName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  const orgHref = `${DASH_ORIGIN}/org${project?.organization_id ? `/${project.organization_id}` : ""}`;
  const profileHref = `${DASH_ORIGIN}/profile${user?.id ? `/${user.id}` : ""}`;

  const guardLink = (event) => {
    if (!confirmNavigation()) event.preventDefault();
  };

  const handleSignOut = async () => {
    if (!confirmNavigation()) return;
    try {
      const supabase = createClient();
      await supabase.auth.signOut();
    } catch (e) {
      console.error("[profile] sign out", e);
    } finally {
      invalidateUserCache();
      window.location.href = `${DASH_ORIGIN}/login?next=docs`;
    }
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        {children || (
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label="Account menu"
            className="p-0 rounded-full border border-border hover:border-border-strong overflow-hidden ml-1 transition-colors"
          >
            <Avatar className="size-full">
              {pfpUrl && <AvatarImage src={pfpUrl} alt={displayName} />}
              <AvatarFallback className="bg-surface-card text-muted-foreground text-[10px] font-semibold border-0">
                {initials}
              </AvatarFallback>
            </Avatar>
          </Button>
        )}
      </DropdownMenuTrigger>

      <DropdownMenuContent
        className="w-72 p-0 rounded-xl border border-border bg-background text-foreground shadow-xl"
        sideOffset={8}
        align="end"
      >
        <div className="p-4 pb-3">
          <DropdownMenuLabel className="p-0">
            <div className="flex items-center gap-3">
              <Avatar className="size-10 border border-border">
                {pfpUrl && <AvatarImage src={pfpUrl} alt={displayName} />}
                <AvatarFallback className="bg-surface-card text-muted-foreground text-xs font-semibold border-0">
                  {initials}
                </AvatarFallback>
              </Avatar>
              <div className="flex flex-col min-w-0 flex-1">
                <span className="text-sm font-semibold text-foreground truncate">{displayName}</span>
                <span className="text-xs text-muted-foreground truncate">{displayEmail}</span>
              </div>
            </div>
          </DropdownMenuLabel>
        </div>

        <DropdownMenuSeparator className="bg-surface-hover mx-0" />

        <div className="p-1.5">
          <DropdownMenuGroup>
            <DropdownMenuItem asChild className={itemStyle}>
              <a href={profileHref} onClick={guardLink}>
                <CircleUserRound className="size-4 text-muted-foreground" />
                <span>Profile</span>
              </a>
            </DropdownMenuItem>

            <DropdownMenuItem asChild className={itemStyle}>
              <a href={orgHref} onClick={guardLink}>
                <UsersRound className="size-4 text-muted-foreground" />
                <span>Organization Settings</span>
              </a>
            </DropdownMenuItem>

            <DropdownMenuItem asChild className={itemStyle}>
              <a href={`${DASH_ORIGIN}/billing`} onClick={guardLink}>
                <Wallet className="size-4 text-muted-foreground" />
                <span>Billing &amp; Plans</span>
              </a>
            </DropdownMenuItem>
          </DropdownMenuGroup>

          <DropdownMenuSeparator className="bg-surface-hover my-1" />

          <DropdownMenuGroup>
            {project ? (
              <DropdownMenuItem className={itemStyle} onSelect={() => setTab("Settings")}>
                <Settings className="size-4 text-muted-foreground" />
                <span>Settings</span>
              </DropdownMenuItem>
            ) : null}

            <DropdownMenuItem asChild className={itemStyle}>
              <a href={profileHref} onClick={guardLink}>
                <ShieldCheck className="size-4 text-muted-foreground" />
                <span>Security</span>
              </a>
            </DropdownMenuItem>
          </DropdownMenuGroup>

          <DropdownMenuSeparator className="bg-surface-hover my-1" />

          <DropdownMenuGroup>
            <DropdownMenuItem asChild className={itemStyle}>
              <a href="mailto:feedback@geiger.studio">
                <MessageCircle className="size-4 text-muted-foreground" />
                <span>Send Feedback</span>
              </a>
            </DropdownMenuItem>

            <DropdownMenuItem asChild className={itemStyle}>
              <a href="mailto:help@geiger.studio">
                <LifeBuoy className="size-4 text-muted-foreground" />
                <span>Help &amp; Support</span>
              </a>
            </DropdownMenuItem>

            <DropdownMenuItem asChild className={`${itemStyle} mb-1`}>
              <a href={`${DASH_ORIGIN}/help`} onClick={guardLink}>
                <BookMarked className="size-4 text-muted-foreground" />
                <span>Documentation</span>
                <ExternalLink className="size-3 ml-auto text-text-secondary" />
              </a>
            </DropdownMenuItem>

            <DropdownMenuItem
              onSelect={handleSignOut}
              className={`${itemBaseStyle} text-muted-foreground hover:bg-red-500/10 focus:bg-red-500/10 hover:text-red-600 dark:hover:text-red-400 focus:text-red-600 dark:focus:text-red-400 group`}
            >
              <LogOut className="size-4 group-hover:text-red-600 dark:group-hover:text-red-400 group-focus:text-red-600 dark:group-focus:text-red-400" />
              <span>Sign out</span>
            </DropdownMenuItem>
          </DropdownMenuGroup>
        </div>

        <div className="px-3 py-2.5 border-t border-border flex items-center justify-between">
          <span className="text-[13px] font-medium text-muted-foreground">Theme</span>
          <ToggleGroup
            type="single"
            value={theme}
            onValueChange={(value) => {
              if (value) setTheme(value);
            }}
            className="bg-surface-subtle border border-border flex items-center rounded-lg p-0.5"
          >
            <ToggleGroupItem
              value="light"
              aria-label="Light theme"
              className="data-[state=on]:bg-surface-active data-[state=on]:text-foreground text-muted-foreground rounded-md hover:bg-surface-card hover:text-foreground px-3 h-7 text-xs gap-1.5 justify-center"
            >
              <Sun className="size-3.5" />
            </ToggleGroupItem>
            <ToggleGroupItem
              value="dark"
              aria-label="Dark theme"
              className="data-[state=on]:bg-surface-active data-[state=on]:text-foreground text-muted-foreground rounded-md hover:bg-surface-card hover:text-foreground px-3 h-7 text-xs gap-1.5 justify-center"
            >
              <Moon className="size-3.5" />
            </ToggleGroupItem>
          </ToggleGroup>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export default ProfileDropdown;
