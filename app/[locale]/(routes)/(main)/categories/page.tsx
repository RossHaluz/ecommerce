import React from "react";
import Categories from "./_components/categories";
import { getCategories } from "@/actions/get-data";
import Section from "@/components/section";
import { buildPageMetadata, getPageSeo } from "@/lib/seo/page-seo";
import { withSocialPreview } from "@/lib/seo/social-preview";
import { localizeCategoryTree } from "@/entities/category/model/category-names/localized-category-name";

export const revalidate = 60;

// Без власного заголовка сторінка брала заголовок головної й забирала в неї запити «запчастини ауді».
export const generateMetadata = async ({ params }: { params: { locale: string } }) =>
  withSocialPreview(await buildPageMetadata(params.locale, "catalog", "/categories"), params.locale);

const CategoriesPage = async ({ params }: { params: { locale: string } }) => {
  const [categories, seo] = await Promise.all([getCategories(), getPageSeo(params.locale, "catalog")]);

  return (
    <Section title={seo.h1} titleAs="h1">
      <Categories categories={localizeCategoryTree(categories ?? [], params.locale)} />
    </Section>
  );
};

export default CategoriesPage;
