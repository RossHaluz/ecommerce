import { CACHE_TAGS, ENDPOINTS } from "./endpoints";
import { request, orNull, STORE_ID } from "./http";
import type { Model, ModelLink } from "@/lib/types";

const MODELS_TTL = 3600;

export function fetchModels() {
  return request<Model[]>(ENDPOINTS.models(STORE_ID), {
    revalidate: MODELS_TTL,
    tags: [CACHE_TAGS.models],
  });
}

export const getModels = () => orNull("models", fetchModels());

/** Ряди з кількома поколіннями (/q7 над q7-4l… і q7-4m…). */
export function fetchModelFamilies() {
  return request<(ModelLink & { generations: ModelLink[] })[]>(ENDPOINTS.modelFamilies(STORE_ID), {
    revalidate: MODELS_TTL,
    tags: [CACHE_TAGS.models],
  });
}

// Для перелінковки: без рядів сторінка лише втрачає кілька посилань, тож помилка — не привід її ламати.
export const getModelFamilies = async () => (await orNull("modelFamilies", fetchModelFamilies())) ?? [];

export function fetchModelDetails(modelSlug: string) {
  return request<Model>(ENDPOINTS.modelDetails(STORE_ID, modelSlug), {
    revalidate: MODELS_TTL,
    tags: [CACHE_TAGS.models],
  });
}

export const getModelDetails = (modelSlug: string) =>
  orNull("modelDetails", fetchModelDetails(modelSlug));
