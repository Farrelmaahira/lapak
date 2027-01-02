import { symmetricDecrypt, symmetricEncrypt } from "better-auth/crypto";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

interface StoredBackupCodes {
  id: string;
  backupCodes: string;
}

export default async function consumeBackupCode(
  { id, backupCodes }: StoredBackupCodes,
  code: string,
) {
  const { secretConfig: key } = await auth.$context;
  const codes: string[] = JSON.parse(
    await symmetricDecrypt({ key, data: backupCodes }),
  );
  if (!codes.includes(code)) return false;
  const remaining = codes.filter((other) => other !== code);
  const { count } = await prisma.twoFactor.updateMany({
    where: { id, backupCodes },
    data: {
      backupCodes: await symmetricEncrypt({
        key,
        data: JSON.stringify(remaining),
      }),
    },
  });
  return count === 1;
}
