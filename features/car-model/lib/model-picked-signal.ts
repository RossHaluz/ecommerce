type ModelPickedListener = (modelName: string) => void;

const listeners = new Set<ModelPickedListener>();

/** A buyer chose their Audi in the picker — not a one-tap return to the remembered model, not a reset. */
export const announceModelPicked = (modelName: string) => listeners.forEach((listener) => listener(modelName));

export const onModelPicked = (listener: ModelPickedListener) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};
