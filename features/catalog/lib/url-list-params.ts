import { sameListParams, type ListParams } from "./list-params";

/** Параметри списку з адреси разом із рядком запиту — його несуть посилання пагінації. */
export interface UrlListParams {
  params: ListParams;
  search: string;
}

export const sameUrlListParams = (a: UrlListParams, b: UrlListParams) =>
  a.search === b.search && sameListParams(a.params, b.params);
