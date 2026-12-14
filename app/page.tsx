import HomeClient from "./home-client";
import PrinciplesSection from "./components/principles-section";
import { projects } from "./projects-data";

export default function Page() {
  return <HomeClient projects={projects} principlesSection={<PrinciplesSection />} />;
}
