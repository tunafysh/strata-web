import FeaturesClient from "./features-client";
import { features } from "./features-data";

export default function FeaturesSection() {
  return <FeaturesClient features={features} />;
}
