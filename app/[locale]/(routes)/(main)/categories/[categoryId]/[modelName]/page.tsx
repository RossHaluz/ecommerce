import { categoryModelMetadata } from "./category-model-metadata";
import { CategoryModelListing } from "./category-model-listing";

interface CategoryModelPageProps {
  params: { locale: string; categoryId: string; modelName: string };
}

// Порожній список: пар «категорія + модель» понад тисячу, тому не генеруємо їх
// при збірці — Next рендерить сторінку при першому запиті й далі віддає з кешу.
// Без цієї функції Next 14 рендерить такий маршрут на кожен запит (no-store).
export const generateStaticParams = () => [];

export const generateMetadata = ({ params }: CategoryModelPageProps) => categoryModelMetadata(params);

const CategoryModelPage = ({ params }: CategoryModelPageProps) => <CategoryModelListing {...params} />;

export default CategoryModelPage;
