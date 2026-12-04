import type { NavIconName } from "@/lib/nav";

// Die Bild-Icons der Tab-Leiste, seit v0.13 (04.12.2026). Vorher waren es Strich-Icons als
// Inline-SVG; Nico hat sie gegen das Icon-Set „Bücherfuchs" getauscht (extern erstellt, Original
// unter Bilder\KI-Bilder\Icon-Set Bücherfuchs.png). Ausgewählt in einer Vorschau mit drei Varianten
// — gewonnen hat „dezent": 30 px, inaktive Reiter blasser, der aktive auf einer hellen Fläche
// (Darstellung in TabBar.tsx).
//
// Zuordnung, mit Nico abgestimmt: Katalog = Fuchs mit Lupe (Suchen und Filtern), Serien =
// Bücherstapel, Hinzufügen = Fuchs, der ein Buch umarmt, Verliehen = Einwurf-Box,
// Mehr = Fuchskopf (wirkt wie ein Profilbild, dort stehen Anmeldung und „Über die App").
//
// Die Dateien sind 96 px groß: genug für 30 px bei dreifacher Pixeldichte, klein genug (4–7 KB),
// dass sich der Bildoptimierer von Next nicht lohnt. Deshalb ein schlichtes <img>.

export function NavIcon({ name, className }: { name: NavIconName; className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/nav/${name}.webp`}
      alt=""
      width={30}
      height={30}
      draggable={false}
      className={className ?? "h-[30px] w-[30px]"}
    />
  );
}
