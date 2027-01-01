import getBusiness from "../server/business.service";
import BusinessForm from "./business-form";

export default async function BusinessSection() {
  return <BusinessForm business={await getBusiness()} />;
}
