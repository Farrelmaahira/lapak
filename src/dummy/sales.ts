import expandDays from "@/features/sales/domain/expand-days";
import type { SalesRecords } from "@/features/sales/types";
import salesDays from "./sales-days";
import methods from "./sales-methods";
import monthly from "./sales-monthly";
import recent from "./sales-recent";
import todayCount from "./sales-today";

const sales: SalesRecords = {
  days: expandDays(salesDays),
  monthly,
  methods,
  recent,
  todayCount,
};

export default sales;
