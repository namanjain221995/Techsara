"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronDown, CloseIcon, MenuIcon, PlusIcon } from "@/components/ui/icons";
import type { NavItem, NavMenuId } from "@/lib/content/site";
import styles from "./Header.module.css";

export type MenuLink = { label: string; href: string; note?: string };
export type MenuColumn = { heading: string; links: MenuLink[] };
export type Menu = {
  intro: { title: string; text: string; href: string; cta: string };
  columns: MenuColumn[];
};
export type MenuData = Record<NavMenuId, Menu>;

type Props = { items: NavItem[]; menus: MenuData };

/** Matches the CSS breakpoint at which the desktop navigation replaces the sheet. */
const DESKTOP_QUERY = "(min-width: 68.75rem)";
const HOVER_OPEN_MS = 60;
const HOVER_CLOSE_MS = 180;

function isCurrent(pathname: string, item: NavItem) {
  return [item.href, ...(item.alsoActiveFor ?? [])].some(
    (base) => pathname === base || pathname.startsWith(`${base}/`),
  );
}

export default function HeaderNav({ items, menus }: Props) {
  const pathname = usePathname() || "/";
  const [openMenu, setOpenMenu] = useState<NavMenuId | null>(null);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [sheetSection, setSheetSection] = useState<NavMenuId | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const hoverTimer = useRef<number | undefined>(undefined);

  // A navigation always closes whatever was open, including a hover that was about to open.
  useEffect(() => {
    window.clearTimeout(hoverTimer.current);
    setOpenMenu(null);
    setSheetOpen(false);
  }, [pathname]);

  // Desktop menus: Escape returns focus to the trigger; a click elsewhere closes.
  useEffect(() => {
    if (!openMenu) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpenMenu(null);
      document.getElementById(`nav-trigger-${openMenu}`)?.focus();
    };
    const onPointer = (event: PointerEvent) => {
      if (!navRef.current?.contains(event.target as Node)) setOpenMenu(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [openMenu]);

  // Mobile sheet: the page behind is made inert and stops scrolling, so keyboard and
  // screen-reader focus stay inside the header until the sheet is closed.
  useEffect(() => {
    if (!sheetOpen) return;
    const outside = document.querySelectorAll<HTMLElement>("[data-site-main], [data-site-footer]");
    outside.forEach((el) => el.setAttribute("inert", ""));
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setSheetOpen(false);
      toggleRef.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      outside.forEach((el) => el.removeAttribute("inert"));
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [sheetOpen]);

  // Rotating a tablet or resizing past the breakpoint must not leave the page inert.
  useEffect(() => {
    const query = window.matchMedia(DESKTOP_QUERY);
    const onChange = () => {
      if (query.matches) setSheetOpen(false);
    };
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  useEffect(() => () => window.clearTimeout(hoverTimer.current), []);

  const hoverTo = (menu: NavMenuId | null, delay: number) => {
    if (!window.matchMedia("(hover: hover)").matches) return;
    window.clearTimeout(hoverTimer.current);
    hoverTimer.current = window.setTimeout(() => setOpenMenu(menu), delay);
  };

  // Choosing a link closes the menu at once and cancels any pending hover, so the panel
  // cannot reopen over the page the visitor just navigated to.
  const closeMenus = () => {
    window.clearTimeout(hoverTimer.current);
    setOpenMenu(null);
  };

  return (
    <>
      <nav ref={navRef} className={styles.nav} aria-label="Primary">
        <ul className={styles.list}>
          {items.map((item) => {
            const current = isCurrent(pathname, item);
            if (!item.menu) {
              return (
                <li key={item.href} className={styles.item}>
                  <Link href={item.href} className={styles.link} aria-current={current ? "page" : undefined}>
                    {item.label}
                  </Link>
                </li>
              );
            }

            const id = item.menu;
            const menu = menus[id];
            const open = openMenu === id;
            return (
              <li
                key={item.href}
                className={styles.item}
                onMouseEnter={() => hoverTo(id, HOVER_OPEN_MS)}
                onMouseLeave={() => hoverTo(null, HOVER_CLOSE_MS)}
                onBlur={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget as Node | null))
                    setOpenMenu((value) => (value === id ? null : value));
                }}
              >
                <button
                  id={`nav-trigger-${id}`}
                  type="button"
                  className={styles.trigger}
                  aria-expanded={open}
                  aria-controls={`nav-panel-${id}`}
                  data-active={current || undefined}
                  onClick={() => {
                    window.clearTimeout(hoverTimer.current);
                    setOpenMenu(open ? null : id);
                  }}
                >
                  {item.label}
                  <ChevronDown size={14} />
                </button>

                <div id={`nav-panel-${id}`} className={styles.panel} hidden={!open}>
                  <div className={`container ${styles.panelInner}`}>
                    <div className={styles.panelIntro}>
                      <p className={styles.panelTitle}>{menu.intro.title}</p>
                      <p className={styles.panelText}>{menu.intro.text}</p>
                      <Link href={menu.intro.href} className="link-arrow" onClick={closeMenus}>
                        {menu.intro.cta}
                        <ArrowRight size={14} />
                      </Link>
                    </div>
                    <div className={styles.panelCols} data-cols={menu.columns.length}>
                      {menu.columns.map((column) => (
                        <div key={column.heading}>
                          <p className={`label ${styles.panelHeading}`}>{column.heading}</p>
                          <ul className={styles.panelList}>
                            {column.links.map((link) => (
                              <li key={link.href}>
                                <Link
                                  href={link.href}
                                  className={styles.panelLink}
                                  aria-current={pathname === link.href ? "page" : undefined}
                                  onClick={closeMenus}
                                >
                                  {link.label}
                                  {link.note ? <span>{link.note}</span> : null}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </nav>

      <button
        ref={toggleRef}
        type="button"
        className={styles.toggle}
        data-nav-toggle
        aria-expanded={sheetOpen}
        aria-controls="mobile-nav"
        aria-label={sheetOpen ? "Close menu" : "Open menu"}
        onClick={() => setSheetOpen((value) => !value)}
      >
        {sheetOpen ? <CloseIcon size={22} /> : <MenuIcon size={22} />}
      </button>

      <div id="mobile-nav" className={styles.sheet} hidden={!sheetOpen}>
        <nav aria-label="Mobile">
          <ul className={styles.sheetList}>
            {items.map((item) => {
              if (!item.menu) {
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={styles.sheetLink}
                      aria-current={isCurrent(pathname, item) ? "page" : undefined}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              }

              const id = item.menu;
              const menu = menus[id];
              const open = sheetSection === id;
              return (
                <li key={item.href}>
                  <button
                    type="button"
                    className={styles.sheetLink}
                    aria-expanded={open}
                    aria-controls={`mobile-section-${id}`}
                    onClick={() => setSheetSection(open ? null : id)}
                  >
                    {item.label}
                    <PlusIcon size={18} className={styles.sheetPlus} />
                  </button>
                  <div id={`mobile-section-${id}`} className={styles.sheetSection} hidden={!open}>
                    {menu.columns.map((column) => (
                      <div key={column.heading}>
                        <p className={`label ${styles.sheetHeading}`}>{column.heading}</p>
                        <ul className={styles.sheetSubList}>
                          {column.links.map((link) => (
                            <li key={link.href}>
                              <Link href={link.href} className={styles.sheetSubLink}>
                                {link.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                    <Link href={menu.intro.href} className="link-arrow">
                      {menu.intro.cta}
                      <ArrowRight size={14} />
                    </Link>
                  </div>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className={styles.sheetFoot}>
          <Link href="/book" className="btn btn-primary btn-lg">
            Book a consultation
            <ArrowRight size={16} />
          </Link>
          <Link href="/contact" className="btn btn-ghost btn-lg">
            Contact us
          </Link>
        </div>
      </div>
    </>
  );
}
