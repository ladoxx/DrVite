import { getImpactData } from "@/lib/impact-actions";
import ImpactClient from "./ImpactClient";

export const metadata = {
  title: "Our Impact | Dr.Vite",
  description: "See how Dr.Vite supports animal welfare and shelters through healthy dog food.",
};

export default async function ImpactPage() {
  const data = await getImpactData();
  return <ImpactClient data={data} />;
}
