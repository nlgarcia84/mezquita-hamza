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
    "https://en.islamicfundraising.com/project/salvemos-la-mezquita-hamza-de-barcelona",
  bankName: "Banco Santander",
  accountHolder: "MEZQUITA HAMZA",
  iban: "ES32 0049 3165 6828 1422 7260",
  bic: "BSCHESMM",
  reference: "DONACIÓN PARA MEZQUITA HAMZA",
};
