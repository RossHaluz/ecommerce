import { resolveListPage } from "@/features/catalog/server/list-page";
import { modelMetadata } from "../../model-metadata";
import { ModelListing } from "../../model-listing";

interface ModelListPageProps {
  params: { locale: string; modelName: string; page: string };
}

const pageOf = ({ locale, modelName, page }: ModelListPageProps["params"]) => resolveListPage(page, `/${modelName}`, locale);

// Як і перша сторінка: рендер при першому запиті, далі — з кешу.
export const generateStaticParams = () => [];

export const generateMetadata = ({ params }: ModelListPageProps) =>
  modelMetadata({ locale: params.locale, modelName: params.modelName, page: pageOf(params) });

const ModelListPage = ({ params }: ModelListPageProps) => (
  <ModelListing locale={params.locale} modelName={params.modelName} page={pageOf(params)} />
);

export default ModelListPage;
