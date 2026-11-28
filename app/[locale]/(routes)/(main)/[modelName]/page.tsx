import { modelMetadata } from "./model-metadata";
import { ModelListing } from "./model-listing";

interface ModelPageProps {
  params: { locale: string; modelName: string };
}

// Порожній список: сторінка моделі рендериться при першому запиті й далі
// віддається з кешу. Без цієї функції Next 14 рендерить її на кожен запит.
export const generateStaticParams = () => [];

export const generateMetadata = ({ params }: ModelPageProps) => modelMetadata(params);

const ModelPage = ({ params }: ModelPageProps) => <ModelListing {...params} />;

export default ModelPage;
