import { resolveListPage } from "@/features/catalog/server/list-page";
import { homeMetadata } from "../../home-metadata";
import { HomeListing } from "../../home-listing";

interface HomeListPageProps {
  params: { locale: string; page: string };
}

const pageOf = ({ locale, page }: HomeListPageProps["params"]) => resolveListPage(page, "/", locale);

// Рендер при першому запиті, далі — з кешу, як і перша сторінка.
export const generateStaticParams = () => [];

export const generateMetadata = ({ params }: HomeListPageProps) => homeMetadata({ locale: params.locale, page: pageOf(params) });

const HomeListPage = ({ params }: HomeListPageProps) => <HomeListing locale={params.locale} page={pageOf(params)} />;

export default HomeListPage;
