import { resolveListPage } from "@/features/catalog/server/list-page";
import { categoryMetadata } from "../../category-metadata";
import { CategoryListing } from "../../category-listing";

interface CategoryListPageProps {
  params: { locale: string; categoryId: string; page: string };
}

const pageOf = ({ locale, categoryId, page }: CategoryListPageProps["params"]) =>
  resolveListPage(page, `/categories/${categoryId}`, locale);

// Як і перша сторінка: рендер при першому запиті, далі — з кешу.
export const generateStaticParams = () => [];

export const generateMetadata = ({ params }: CategoryListPageProps) =>
  categoryMetadata({ locale: params.locale, categoryId: params.categoryId, page: pageOf(params) });

const CategoryListPage = ({ params }: CategoryListPageProps) => (
  <CategoryListing locale={params.locale} categoryId={params.categoryId} page={pageOf(params)} />
);

export default CategoryListPage;
