import { describe, expect, it } from "vitest";
import { listBasePath, listPagePath, pageFromPath, parsePageSegment } from "./list-page-path";

describe("pageFromPath", () => {
  it("reads the page from the address, the first page has none", () => {
    expect(pageFromPath("/q7-4m-2015-2019/page/3")).toBe(3);
    expect(pageFromPath("/categories/bampera/q8-2018--2023/page/12")).toBe(12);
    expect(pageFromPath("/page/2")).toBe(2);
    expect(pageFromPath("/q7-4m-2015-2019")).toBeNull();
  });
});

describe("listBasePath", () => {
  it("drops the page part and keeps the list", () => {
    expect(listBasePath("/categories/bampera/page/4")).toBe("/categories/bampera");
    expect(listBasePath("/page/2")).toBe("/");
    expect(listBasePath("/q8-2024-")).toBe("/q8-2024-");
  });
});

describe("listPagePath", () => {
  it("gives page N its own address and the first page none, so /page/1 never exists", () => {
    expect(listPagePath("/q7-4m-2015-2019", 2)).toBe("/q7-4m-2015-2019/page/2");
    expect(listPagePath("/", 5)).toBe("/page/5");
    expect(listPagePath("/categories/kryla", 1)).toBe("/categories/kryla");
    expect(listPagePath("/", 1)).toBe("/");
  });
});

describe("parsePageSegment", () => {
  it("accepts whole pages from 2, marks 1 as the first page and refuses the rest", () => {
    expect(parsePageSegment("2")).toBe(2);
    expect(parsePageSegment("35")).toBe(35);
    expect(parsePageSegment("1")).toBe("first");
    for (const junk of ["0", "-1", "2.5", "abc", "", "02x", "02"]) expect(parsePageSegment(junk)).toBeNull();
  });
});
