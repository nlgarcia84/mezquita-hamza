interface DonationConfig {
  campaignUrl: string;
  bankName: string;
  accountHolder: string;
  iban: string;
  bic: string;
  reference: string;
}

export const donations: DonationConfig = {
  campaignUrl:
    "https://islamicfundraising.com/project/salvemos-la-mezquita-hamza-de-barcelona",
  bankName: "CAIXABANK",
  accountHolder: "MEZQUITA HAMZA",
  iban: "ES21 2100 3235 3622 0079 8792",
  bic: "CAIXESBBXXX",
  reference: "DONACIÓN PARA MEZQUITA HAMZA",
};
