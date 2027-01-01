import getDecisions from "../server/decisions.service";
import DecisionHistory from "./decision-history";

export default async function DecisionSection() {
  return <DecisionHistory decisions={await getDecisions()} />;
}
