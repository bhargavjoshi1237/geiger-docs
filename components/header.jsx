"use client";

import { useEffect, useState } from "react";
import { SuiteHeader } from "@geiger/ui/suite-header";
import { getUser } from "@/lib/supabase/user";
import { ProfileDropdown } from "@/components/internal/topbar/dialogue/profile_dropdown";

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

// Landing header: the suite header with the signed-in profile, mirroring geiger-events.
export function Header({ dashboardHref = "/org" }) {
  const [user, setUser] = useState(null);
  const [resolved, setResolved] = useState(false);

  useEffect(() => {
    let active = true;
    getUser()
      .then((u) => active && setUser(u))
      .finally(() => active && setResolved(true));
    return () => {
      active = false;
    };
  }, []);

  // Hold a placeholder until the session resolves so the header never flashes "Sign In" at a signed-in user.
  const profile = user ? (
    <ProfileDropdown />
  ) : resolved ? null : (
    <div className="h-8 w-8 rounded-full border border-border bg-surface-subtle" />
  );

  return (
    <SuiteHeader
      label="Geiger Docs"
      logoSrc={`${BASE_PATH}/logo1.svg`}
      homeHref={BASE_PATH || "/"}
      userId={user?.id}
      profile={profile}
      dashboardHref={dashboardHref}
    />
  );
}
