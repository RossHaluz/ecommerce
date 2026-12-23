import { Suspense, type FC, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { CategorySidebar } from "@/features/catalog/components/category-sidebar/category-sidebar";
import { ListHeading } from "@/features/catalog/components/list-heading";
import { ListToolbar } from "@/features/catalog/components/list-toolbar/list-toolbar";
import { ShareModelCategories } from "@/features/catalog/model-categories/share-model-categories";

interface MainSectionProps {
  title: string;
  page?: number;
  children: ReactNode;
  shouldBeCategories?: boolean;
  shouldBeModels?: boolean;
  /** Slugs of the categories with this page's model's parts; without them the menu offers every category. */
  modelCategories?: string[];
}

/**
 * Каркас сторінки списку, як у великих каталогах: панель моделі й фільтрів — на всю ширину й прилипає
 * під шапкою; категорії збоку прилипають під нею й гортаються своїм скролом, не відпускаючи товари.
 */
const MainSection: FC<MainSectionProps> = ({ children, title, page, shouldBeCategories = true, shouldBeModels = true, modelCategories }) => (
  <section className="container mb-6 mt-3 flex flex-col gap-3">
    {modelCategories && <ShareModelCategories slugs={modelCategories} />}
    <ListHeading title={title} page={page} />
    <ListToolbar withModel={shouldBeModels} withCategories={shouldBeCategories} modelCategories={modelCategories} />
    <div className={cn("grid items-start gap-6", shouldBeCategories && "lg:grid-cols-[272px_minmax(0,1fr)]")}>
      {shouldBeCategories && (
        <aside className="sticky top-[148px] hidden max-h-[calc(100vh-164px)] overflow-y-auto rounded-xl lg:block">
          {/* Окрема межа — гідратується після першого заходу, з паузами (TBT на ПК). */}
          <Suspense>
            <CategorySidebar modelCategories={modelCategories} />
          </Suspense>
        </aside>
      )}
      <div className="flex min-w-0 flex-col gap-3">{children}</div>
    </div>
  </section>
);

export default MainSection;
