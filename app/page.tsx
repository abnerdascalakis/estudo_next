import type { Metadata } from "next";
import { BeeHome } from "../components/bee-home";

export const metadata: Metadata = {
  title: "Alma Dourada | Mel artesanal",
  description:
    "Mel puro, colhido com cuidado e respeito ao ritmo das abelhas.",
};

export default function Home() {
  return <BeeHome />;
}
