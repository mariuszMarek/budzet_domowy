import StronaGlowna from "../pages/strona_glowna";
import WydatkiDzienne from "../pages/wydatki_dzienne";
import WydatekDzienny from "../pages/dodaj_wydatek_dzienny";

export const APP_ROUTES = [
  {
    id: "home",
    path: "strona_glowna",
    label: "Główna",
    component: StronaGlowna,
    title: "Strona Główna"
  },
  {
    id: "daily_expenses",
    path: "wydatki_dzienne",
    label: "Dzienne",
    component: WydatkiDzienne,
    title: "Wydatki Dzienne"
  },
  {
    id: "add_expense",
    path: "formularz",
    label: "Formularz",
    component: WydatekDzienny,
    title: "Dodaj Wydatek"
  },
  {
    id: "settings",
    path: "ustawienia",
    label: "Ustawienia",
    component: () => <div className="p-4">Ustawienia (W budowie)</div>, // Placeholder or actual component if exists, inferred from original code it was string "Ustawienia" but rendered via Route element? The original was just text.
    title: "Ustawienia"
  }
];
