export interface TwoFactorSetup {
  totpURI: string;
  secret: string;
  backupCodes: string[];
}
