import { MONTHS, type Month } from "./months";

const fullName = new Intl.DateTimeFormat("id-ID", {
  month: "long",
  timeZone: "UTC",
});

export default function formatMonth(month: Month) {
  return fullName.format(new Date(Date.UTC(2000, MONTHS.indexOf(month), 1)));
}
