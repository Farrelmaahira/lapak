import ChoiceField from "@/components/molecules/choice-field";
import SectionCard from "@/components/molecules/section-card";
import { PAYMENT_METHODS, type Sale } from "@/features/sales/schema";
import formatLongDate from "@/lib/format-long-date";
import parseDate from "../domain/parse-date";
import type { DateOrder } from "../types";

interface ImportQuestionsProps {
  dateSample?: string;
  methods: string[];
  onDateOrder: (order: DateOrder) => void;
  onMethod: (name: string, method: Sale["method"]) => void;
}

const ORDERS: DateOrder[] = ["dmy", "mdy"];

export default function ImportQuestions(props: ImportQuestionsProps) {
  const { dateSample, methods, onDateOrder, onMethod } = props;
  const dates = dateSample
    ? ORDERS.map((order) => formatLongDate(parseDate(dateSample, order) ?? dateSample))
    : [];
  return (
    <SectionCard title="Ada yang perlu dipastikan" description="Jawab dulu, baru hasilnya muncul.">
      <div className="flex flex-col gap-6">
        {dateSample && (
          <ChoiceField
            name="date-order"
            label={`Di file tertulis ${dateSample}. Maksudnya tanggal berapa?`}
            options={dates}
            onValueChange={(value) => onDateOrder(ORDERS[dates.indexOf(value)])}
          />
        )}
        {methods.map((name, index) => (
          <ChoiceField
            key={name}
            name={`method-${index}`}
            label={`${name} dicatat sebagai apa?`}
            options={PAYMENT_METHODS}
            onValueChange={(value) => onMethod(name, value as Sale["method"])}
          />
        ))}
      </div>
    </SectionCard>
  );
}
