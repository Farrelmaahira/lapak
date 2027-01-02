"use client";

import FilePicker from "@/components/molecules/file-picker";
import Icons from "@/components/icons";
import Button from "@/components/ui/button/button";
import Card from "@/components/ui/card/card";
import CardContent from "@/components/ui/card/card-content";
import FieldError from "@/components/ui/field/field-error";
import downloadCsv from "@/lib/download-csv";
import IMPORT_FIELDS from "../fields";
import useCsvFile from "../hooks/use-csv-file";
import type { CsvFile } from "../types";

interface UploadStepProps {
  onDone: (file: CsvFile) => void;
}

const TEMPLATE = [Object.values(IMPORT_FIELDS).map(({ label }) => label)];

export default function UploadStep({ onDone }: UploadStepProps) {
  const { error, pick } = useCsvFile(onDone);
  return (
    <Card>
      <CardContent className="flex flex-col gap-5">
        <p>
          Unduh laporan transaksi dari aplikasi kasirmu dalam bentuk CSV. Pilih laporan yang merinci
          menu di tiap transaksi, bukan yang cuma berisi total harian.
        </p>
        <p className="text-muted-foreground">
          Yang harus ada: tanggal, nomor transaksi, menu, jumlah, harga, dan cara bayar. Nama
          kolomnya boleh beda, nanti kamu cocokkan. Paling besar 2 MB.
        </p>
        <div className="flex flex-wrap gap-2">
          <FilePicker label="Pilih file" accept=".csv,text/csv" isSingle onPick={pick} />
          <Button variant="outline" onClick={() => downloadCsv("template-impor-lapak.csv", TEMPLATE)}>
            <Icons.download aria-hidden /> Unduh template kosong
          </Button>
        </div>
        {error && <FieldError>{error}</FieldError>}
      </CardContent>
    </Card>
  );
}
