"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";

import lopestLogo from "@/assets/lopest-logo.png";
import { Glyph } from "@/components/casa-negocio/shared/glyph";
import { NOVEDADES_HREF } from "@/components/versiones/version-footer-link";
import { cnShellRecipes as r } from "@/design-system/recipes/casa-negocio";

import {
  buildRailEntries,
  CREATE_ITEMS,
  isCreateItemActive,
  isRailItemActive,
  SIGN_OUT_GLYPH,
  type RailEntry,
  type RailItem,
} from "./rail-items";
import { UserAvatar, type ModuleUser } from "./user-avatar";

interface AppRailProps {
  user: ModuleUser;
  /** Current platform version; null hides it. */
  version: string | null;
}

const CHEVRON = "M6 9l6 6 6-6";

/**
 * Dark folded rail of the whole app (`Sidebar.dc.html`), from 768 px up.
 *
 * Three stacked parts so the rail never scrolls as a whole:
 *   1. the Lopest logo (fixed);
 *   2. «Crear» and «Navegación», the only part that scrolls, vertically,
 *      when the window is short;
 *   3. the account (fixed): the avatar is a button whose menu holds
 *      «Cerrar sesión», and the version under it opens Novedades.
 *
 * «Casa y Negocio» is a disclosure that unfolds Negocio and Casa on a raised
 * well; it starts open while one of them is the page.
 */
export function AppRail({ user, version }: AppRailProps) {
  const pathname = usePathname();
  const entries = buildRailEntries();

  return (
    <nav aria-label="Navegación principal" className={r.rail}>
      <Link
        href="/creditos"
        aria-label="Lopest, ir a Créditos"
        title="Lopest"
        className={r.railBrand}
      >
        <Image
          src={lopestLogo}
          alt=""
          width={88}
          height={88}
          priority
          className={r.railBrandImage}
        />
      </Link>

      <div className={r.railScroll}>
        <p className={r.railSection}>Crear</p>
        {CREATE_ITEMS.map((item) => (
          <RailLink
            key={item.href}
            item={item}
            active={isCreateItemActive(item.href, pathname)}
          />
        ))}

        <span aria-hidden="true" className={r.railDivider} />
        <p className={r.railSection}>Navegación</p>
        {entries.map((entry) =>
          entry.kind === "group" ? (
            <RailGroup key={entry.href} entry={entry} pathname={pathname} />
          ) : (
            <RailLink
              key={entry.href}
              item={entry}
              // On «Nuevo crédito» the Crear action is the page, not the list.
              active={
                isRailItemActive(entry.href, pathname) &&
                !CREATE_ITEMS.some((c) => isCreateItemActive(c.href, pathname))
              }
            />
          ),
        )}
      </div>

      <AccountFooter user={user} version={version} />
    </nav>
  );
}

function RailLink({ item, active }: { item: RailItem; active: boolean }) {
  return (
    <Link
      href={item.href}
      aria-current={active ? "page" : undefined}
      aria-label={item.shortLabel === item.label ? undefined : item.label}
      title={item.label}
      className={r.railItem}
    >
      <span className={[r.railIcon, active ? r.railIconActive : ""].join(" ")}>
        <Glyph path={item.glyph} fallback={item.icon} />
      </span>
      <span className={r.railLabel}>{item.shortLabel}</span>
    </Link>
  );
}

function RailGroup({
  entry,
  pathname,
}: {
  entry: Extract<RailEntry, { kind: "group" }>;
  pathname: string | null;
}) {
  const within = entry.children.some((child) =>
    isRailItemActive(child.href, pathname),
  );
  const [open, setOpen] = useState(within);
  const listId = `rail-grupo-${entry.href.replace(/\W+/g, "-")}`;

  // Arriving at one of its modules from elsewhere unfolds the group
  // (state adjusted during render, React's pattern for derived resets).
  const [wasWithin, setWasWithin] = useState(within);
  if (within !== wasWithin) {
    setWasWithin(within);
    if (within) setOpen(true);
  }

  return (
    <>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={listId}
        title={entry.label}
        onClick={() => setOpen((value) => !value)}
        className={r.railItem}
      >
        <span
          className={[r.railIcon, within && !open ? r.railIconWithin : ""].join(
            " ",
          )}
        >
          <Glyph path={entry.glyph} fallback={entry.icon} />
        </span>
        <span className={r.railLabel}>{entry.shortLabel}</span>
        <Glyph
          path={CHEVRON}
          className={[r.railChevron, open ? r.railChevronOpen : ""].join(" ")}
          strokeWidth={2.2}
        />
      </button>
      {open ? (
        <div id={listId} className={r.railGroup}>
          {entry.children.map((child) => (
            <RailLink
              key={child.href}
              item={child}
              active={isRailItemActive(child.href, pathname)}
            />
          ))}
        </div>
      ) : null}
    </>
  );
}

/**
 * The avatar opens a small menu beside the rail with who is signed in and
 * «Cerrar sesión». It closes with Escape (focus back to the avatar), a click
 * outside, or moving focus away.
 */
function AccountFooter({ user, version }: AppRailProps) {
  const [open, setOpen] = useState(false);
  const [signingOut, startSignOut] = useTransition();
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuId = "rail-cuenta";

  useEffect(() => {
    if (!open) return;
    function onPointer(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    }
    function onKey(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    }
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const roles =
    user.roleNames.length > 0 ? user.roleNames.join(" · ") : "Usuario";

  return (
    <div
      ref={rootRef}
      className={r.railFooter}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null))
          setOpen(false);
      }}
    >
      {open ? (
        <div
          id={menuId}
          role="group"
          aria-label="Tu cuenta"
          className={r.accountMenu}
        >
          <div className={r.accountHead}>
            <UserAvatar user={user} size="small" />
            <div className="min-w-0">
              <p className={r.accountName}>{user.nombre || "Usuario"}</p>
              <p className={r.accountRole}>{roles}</p>
            </div>
          </div>
          <button
            type="button"
            className={r.accountItem}
            disabled={signingOut}
            onClick={() =>
              startSignOut(() => void signOut({ callbackUrl: "/login" }))
            }
          >
            <Glyph path={SIGN_OUT_GLYPH} />
            {signingOut ? "Cerrando sesión…" : "Cerrar sesión"}
          </button>
        </div>
      ) : null}
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        aria-label={`Cuenta de ${user.nombre || "Usuario"}`}
        title="Tu cuenta"
        className={r.avatarButton}
        onClick={() => setOpen((value) => !value)}
      >
        <UserAvatar user={user} decorative />
      </button>
      {version ? (
        <Link
          href={NOVEDADES_HREF}
          aria-label={`Versión ${version}. Ver novedades`}
          className={r.version}
        >
          v{version}
        </Link>
      ) : null}
    </div>
  );
}
