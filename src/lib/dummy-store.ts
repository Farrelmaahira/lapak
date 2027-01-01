import decisions from "@/dummy/agent-decisions";
import agentTasks from "@/dummy/agent-tasks";
import type { AgentTask, Decision } from "@/features/agent/types";
import dummyBusiness from "@/dummy/business";
import type { Business } from "@/features/business/schema";
import products from "@/dummy/products";
import type { Product } from "@/features/products/schema";

interface DummyStore {
  business: Business;
  decisions: Decision[];
  products: Product[];
  tasks: AgentTask[];
}

const globalForStore = globalThis as unknown as { dummyStore?: DummyStore };

const store = (globalForStore.dummyStore ??= structuredClone({
  business: dummyBusiness,
  decisions,
  products,
  tasks: agentTasks,
}));

export default store;
