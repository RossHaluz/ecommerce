import { Spinner } from "@/components/ui/spinner";

/** Покривало на картці, поки відкривається товар: без нього клік 2–4 с виглядав так, ніби не спрацював. */
export const ProductCardOpening = () => (
  <div className="absolute inset-0 z-10 flex items-center justify-center rounded-xl bg-white/60">
    <Spinner className="size-8 text-[#C0092A]" />
  </div>
);
