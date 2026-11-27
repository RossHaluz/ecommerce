import { homeMetadata } from "./home-metadata";
import { HomeListing } from "./home-listing";

interface HomePageProps {
  params: { locale: string };
}

export const generateMetadata = ({ params }: HomePageProps) => homeMetadata({ locale: params.locale });

const Home = ({ params }: HomePageProps) => <HomeListing locale={params.locale} />;

export default Home;
