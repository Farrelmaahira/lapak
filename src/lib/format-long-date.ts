const longDate = new Intl.DateTimeFormat("id-ID", {
  dateStyle: "long",
  timeZone: "UTC",
});

export default function formatLongDate(date: Date | string) {
  return longDate.format(new Date(date));
}
