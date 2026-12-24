import { pageKind, type PageKind } from "./page-kind";

export type FloatingLayer = "channelPrompt" | "contactsButton" | "modelRating";

/** desktopOnly: на телефоні тут уже є липка панель чи поле, на які шар ліг би. */
export type FloatingVisibility = "everywhere" | "desktopOnly" | "nowhere";

type LayerRule = Partial<Record<PageKind, FloatingVisibility>> & { otherwise: FloatingVisibility };

// Одна таблиця на всі плаваючі шари (аудит 21.12, власник 24.12): канал не перебиває вибір і купівлю, кнопка
// контактів не лягає на «Купити», поле VIN і телефон у формі, опитування — лише над списком, для якого обирали модель.
const RULES: Record<FloatingLayer, LayerRule> = {
  channelPrompt: {
    info: "everywhere",
    favorites: "everywhere",
    account: "everywhere",
    orderDone: "everywhere",
    otherwise: "nowhere",
  },
  contactsButton: {
    product: "desktopOnly",
    checkout: "desktopOnly",
    cart: "desktopOnly",
    vin: "desktopOnly",
    otherwise: "everywhere",
  },
  modelRating: { home: "everywhere", list: "everywhere", otherwise: "nowhere" },
};

export const floatingVisibility = (layer: FloatingLayer, pathname: string): FloatingVisibility => {
  const rule = RULES[layer];
  return rule[pageKind(pathname)] ?? rule.otherwise;
};

/** Над «нічого не знайдено» вже є форма з телефоном — кнопка контактів на телефоні лягала б на неї. */
const HIDDEN_WHEN_NOTHING_FOUND: ReadonlySet<FloatingLayer> = new Set<FloatingLayer>(["contactsButton"]);

// Ім'я атрибута мусить збігатися з NOTHING_FOUND_ATTRIBUTE: Tailwind бачить лише повний рядок класу.
const NOTHING_FOUND_PHONE_HIDE = "max-lg:[html[data-nothing-found]_&]:hidden";

/** Класи шару на цій сторінці; null — не рендерити зовсім. */
export const floatingLayerClass = (layer: FloatingLayer, pathname: string): string | null => {
  const visibility = floatingVisibility(layer, pathname);
  if (visibility === "nowhere") return null;
  return [visibility === "desktopOnly" && "max-lg:hidden", HIDDEN_WHEN_NOTHING_FOUND.has(layer) && NOTHING_FOUND_PHONE_HIDE]
    .filter(Boolean)
    .join(" ");
};
