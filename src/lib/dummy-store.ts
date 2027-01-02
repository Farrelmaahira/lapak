import addMistakes from "@/dummy/add-mistakes";
import decisions from "@/dummy/agent-decisions";
import products from "@/dummy/products";
import sales from "@/dummy/sales";
import type { AgentTask, Decision } from "@/features/agent/types";
import type { Product } from "@/features/products/schema";
import type { SalesRecords } from "@/features/sales/types";

interface DummyStore {
  decisions: Decision[];
  products: Product[];
  sales: SalesRecords;
  tasks: AgentTask[];
}

const globalForStore = globalThis as unknown as { dummyStore?: DummyStore };

const store = (globalForStore.dummyStore ??= addMistakes<DummyStore>(
  structuredClone({
    decisions,
    products,
    sales,
    tasks: [],
  }),
));

export default store;
