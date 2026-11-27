import { resolveListPage } from "@/features/catalog/server/list-page";
import { categoryModelMetadata } from "../../category-model-metadata";
import { CategoryModelListing } from "../../category-model-listing";

interface CategoryModelListPageProps {
  params: { locale: string; categoryId: string; modelName: string; page: string };
}

const pageOf = ({ locale, categoryId, modelName, page }: CategoryModelListPageProps["params"]) =>
  resolveListPage(page, `/categories/${categoryId}/${modelName}`, locale);

// Як і перша сторінка: рендер при першому запиті, далі — з кешу.
export const generateStaticParams = () => [];

export const generateMetadata = ({ params }: CategoryModelListPageProps) =>
  categoryModelMetadata({ locale: params.locale, categoryId: params.categoryId, modelName: params.modelName, page: pageOf(params) });

const CategoryModelListPage = ({ params }: CategoryModelListPageProps) => (
  <CategoryModelListing
    locale={params.locale}
    categoryId={params.categoryId}
    modelName={params.modelName}
    page={pageOf(params)}
  />
);

export default CategoryModelListPage;
