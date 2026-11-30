import { useTranslations } from "next-intl";
import Breadcrumbs from "@/components/breadcrumb";
import { withPageNumber } from "@/lib/seo/list-page-metadata";

interface ListHeadingProps {
  title: string;
  page?: number;
}

/** Над товарами, а не над меню: заголовок підписує саме список, і з нього починається сторінка для Google. */
export const ListHeading = ({ title, page = 1 }: ListHeadingProps) => {
  const t = useTranslations("seo");
  // Як і в <title>: однаковий H1 на всіх сторінках списку Google вважає дублями.
  const heading = title && page > 1 ? withPageNumber(title, t("pageNumber", { page })) : title;

  return (
    <div className="flex flex-col gap-1.5">
      <Breadcrumbs />
      {heading && <h1 className="text-xl font-extrabold leading-tight text-[#2E2E2E] lg:text-[28px]">{heading}</h1>}
    </div>
  );
};
