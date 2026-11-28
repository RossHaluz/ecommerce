import { getCategories } from "@/actions/get-data";
import { categoryMetadata } from "./category-metadata";
import { CategoryListing } from "./category-listing";

interface CategoryPageProps {
  params: { locale: string; categoryId: string };
}

export async function generateStaticParams() {
  const categories = await getCategories();

  return (categories ?? []).map((category) => ({
    categoryId: category.category_name,
  }));
}

export const generateMetadata = ({ params }: CategoryPageProps) => categoryMetadata(params);

const CategoryPage = ({ params }: CategoryPageProps) => <CategoryListing {...params} />;

export default CategoryPage;
