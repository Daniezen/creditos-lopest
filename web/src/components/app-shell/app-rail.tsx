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

const PLUS_GLYPH = "M12 5v14M5 12h14";

/**
 * Dark folded rail of the whole app (`Sidebar.dc.html`), from 768 px up.
 *
 * Three stacked parts so the rail never scrolls as a whole:
 *   1. the Lopest logo and «+» (fixed). «+» is the quick «Crear» actions,
 *      a light round button set apart from the destinations, whose menu
 *      opens beside the rail;
 *   2. the destinations, the only part that scrolls, vertically, when the
 *      window is short. No section titles: the father read them as buttons;
 *   3. the account (fixed): the avatar opens a menu with «Cerrar sesión»,
 *      and the version under it opens Novedades.
 *
 * ONE RULE for the whole rail: an icon goes to a page; something with
 * several choices («+», «Casa y Negocio», the avatar) opens a menu beside
 * the rail. «Casa y Negocio» takes the name and icon of the module you are
 * in, so the rail always says where you are.
 */
export function AppRail({ user, version }: AppRailProps) {
  const pathname = usePathname();
  const entries = buildRailEntries();
  const enCrear = CREATE_ITEMS.some((c) =>
    isCreateItemActive(c.href, pathname),
  );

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

      <RailMenu
        id="rail-crear"
        titulo="Crear"
        trigger={(props) => (
          <button
            {...props}
            aria-label="Crear"
            title="Crear"
            className={r.railCreate}
          >
            <Glyph path={PLUS_GLYPH} className="size-5" strokeWidth={2.4} />
          </button>
        )}
        items={CREATE_ITEMS.map((item) => ({
          item,
          active: isCreateItemActive(item.href, pathname),
        }))}
      />

      <span aria-hidden="true" className={r.railDivider} />

      <div className={r.railScroll}>
        {entries.map((entry) =>
          entry.kind === "group" ? (
            <RailGroup key={entry.href} entry={entry} pathname={pathname} />
          ) : (
            <RailLink
              key={entry.href}
              item={entry}
              // On «Nuevo crédito» the Crear action is the page, not the list.
              active={isRailItemActive(entry.href, pathname) && !enCrear}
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

/**
 * «Casa y Negocio»: one rail item that opens Negocio and Casa beside the
 * rail. Inside one of them the item shows that module (its icon on the
 * active well, its name), so the rail still says where you are.
 */
function RailGroup({
  entry,
  pathname,
}: {
  entry: Extract<RailEntry, { kind: "group" }>;
  pathname: string | null;
}) {
  const actual = entry.children.find((child) =>
    isRailItemActive(child.href, pathname),
  );
  const shown = actual ?? entry;
  return (
    <RailMenu
      id={`rail-grupo-${entry.href.replace(/\W+/g, "-")}`}
      titulo={entry.label}
      trigger={(props) => (
        <button
          {...props}
          title={entry.label}
          aria-label={actual ? `${entry.label}: ${actual.label}` : entry.label}
          className={r.railItem}
        >
          <span
            className={[r.railIcon, actual ? r.railIconActive : ""].join(" ")}
          >
            <Glyph path={shown.glyph} fallback={shown.icon} />
          </span>
          <span className={r.railLabel}>{shown.shortLabel}</span>
        </button>
      )}
      items={entry.children.map((child) => ({
        item: child,
        active: isRailItemActive(child.href, pathname),
      }))}
    />
  );
}

type TriggerProps = {
  ref: React.Ref<HTMLButtonElement>;
  type: "button";
  "aria-expanded": boolean;
  "aria-controls": string | undefined;
  onClick: () => void;
};

/**
 * A button of the rail and the menu it opens beside the rail.
 *
 * The menu is `position: fixed`, placed from the button's box when it opens:
 * the rail's middle scrolls (overflow), which would clip an absolutely
 * placed child. It closes with Escape (focus back to the button), a click
 * outside, focus leaving it, choosing an item, scrolling or resizing (its
 * place would be stale). Opening moves the focus to the first item.
 */
function RailMenu({
  id,
  titulo,
  trigger,
  items,
}: {
  id: string;
  titulo: string;
  trigger: (props: TriggerProps) => React.ReactNode;
  items: { item: RailItem; active: boolean }[];
}) {
  const [pos, setPos] = useState<{ top: number; left: number } | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const open = pos !== null;

  function abrir() {
    const box = buttonRef.current?.getBoundingClientRect();
    if (!box) return;
    // Room for the title and the items; never below the window's bottom.
    const alto = 56 + items.length * 56;
    setPos({
      top: Math.max(8, Math.min(box.top, window.innerHeight - alto - 8)),
      left: box.right + 8,
    });
  }

  useEffect(() => {
    if (!open) return;
    menuRef.current
      ?.querySelector<HTMLElement>("a")
      ?.focus({ preventScroll: true });
    const cerrar = () => setPos(null);
    function onPointer(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) cerrar();
    }
    function onKey(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      cerrar();
      buttonRef.current?.focus();
    }
    function onScroll(event: Event) {
      if (!menuRef.current?.contains(event.target as Node)) cerrar();
    }
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    window.addEventListener("scroll", onScroll, true);
    window.addEventListener("resize", cerrar);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", onScroll, true);
      window.removeEventListener("resize", cerrar);
    };
  }, [open]);

  return (
    <div
      ref={rootRef}
      className="contents"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null))
          setPos(null);
      }}
    >
      {trigger({
        ref: buttonRef,
        type: "button",
        "aria-expanded": open,
        "aria-controls": open ? id : undefined,
        onClick: () => (open ? setPos(null) : abrir()),
      })}
      {pos ? (
        <div
          ref={menuRef}
          id={id}
          role="group"
          aria-label={titulo}
          className={r.railMenu}
          style={{ top: pos.top, left: pos.left }}
        >
          <p className={r.railMenuTitle}>{titulo}</p>
          {items.map(({ item, active }) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={r.railMenuItem}
              onClick={() => setPos(null)}
            >
              <span className={r.railMenuIcon}>
                <Glyph
                  path={item.glyph}
                  fallback={item.icon}
                  className="size-4.5"
                />
              </span>
              <span className="min-w-0">
                {item.label}
                {item.description ? (
                  <span className={r.railMenuSub}>{item.description}</span>
                ) : null}
              </span>
            </Link>
          ))}
        </div>
      ) : null}
    </div>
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
