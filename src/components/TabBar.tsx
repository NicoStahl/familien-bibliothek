"use client";

// Feste Leiste am unteren Rand — die Hauptnavigation, nicht nur eine Handy-Variante: Das
// iPhone ist Primärgerät, der Katalog wird vor dem Regal bedient. Am Rechner bleibt sie
// stehen und wandert nur mittig unter den auf Lesebreite begrenzten Inhalt.
//
// Höhe 66 px plus env(safe-area-inset-bottom); bis v0.12 waren es 63 px, die Bild-Icons sind
// größer als die früheren Strich-Icons. `.hat-tabbar` in globals.css hält denselben Wert als
// Abstand unter dem Inhalt — beide zusammen ändern. Der safe-area-Zusatz liefert nur dann einen
// Wert, wenn im viewport-Export `viewportFit: "cover"` steht — sonst liegt die Leiste auf iPhones
// unter dem Home-Balken.

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NavIcon } from "@/components/NavIcons";
import { TABS, isActivePath } from "@/lib/nav";
import { useTexte } from "@/components/SpracheProvider";

export function TabBar() {
  const pathname = usePathname();
  const t = useTexte();

  return (
    <nav
      aria-label={t.nav.hauptnavigation}
      className="tabbar fixed inset-x-0 bottom-0 z-40 border-t border-linie bg-papier"
    >
      <ul className="mx-auto flex max-w-2xl items-stretch">
        {TABS.map((item) => {
          const active = isActivePath(pathname, item.href);
          return (
            <li key={item.href} className="flex-1">
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`flex h-[66px] flex-col items-center justify-center gap-1 text-[10px] leading-none ${
                  active ? "font-semibold text-tinte" : "text-stein"
                }`}
              >
                {/* Bunte Bilder können nicht wie die früheren Strich-Icons die Farbe wechseln.
                    Der aktive Reiter bekommt deshalb eine helle Fläche, die übrigen werden
                    entsättigt und blasser — sonst stünde neben dem Cover-Grid eine zweite
                    bunte Fläche gleicher Lautstärke. */}
                <span
                  className={`grid h-[34px] w-[42px] place-items-center rounded-[10px] transition ${
                    active ? "bg-karte ring-1 ring-linie-zart" : ""
                  }`}
                >
                  <NavIcon
                    name={item.icon}
                    className={`h-[30px] w-[30px] transition ${active ? "" : "opacity-70 saturate-[.55]"}`}
                  />
                </span>
                {t.nav[item.label]}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
