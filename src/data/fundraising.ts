interface FundraisingCampaign {
  title: string;
  description: string;
  goal: number;
  currency: "EUR";
  updatedAt: string;
  raised: number;
}

export const fundraising: FundraisingCampaign = {
  title: "Construyamos juntos nuestra nueva mezquita.",
  description:
    "Ayúdanos a garantizar el futuro de nuestra comunidad y de las próximas generaciones.",
  goal: 350000,
  currency: "EUR",
  updatedAt: "2026-12-08",
  raised: 110000,
};
