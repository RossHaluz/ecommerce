import { buildPageMetadata } from "@/lib/seo/page-seo";
import { HomeListing } from "./home-listing";

interface HomePageProps {
  params: { locale: string };
}

export const generateMetadata = ({ params }: HomePageProps) => buildPageMetadata(params.locale, "home", "/");

const Home = ({ params }: HomePageProps) => <HomeListing locale={params.locale} />;

export default Home;
