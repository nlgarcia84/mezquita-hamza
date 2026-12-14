interface FundraisingCampaign {
  goal: number;
  currency: "EUR";
  updatedAt: string;
  raised: number;
  deadline: string;
}

export const fundraising: FundraisingCampaign = {
  goal: 350000,
  currency: "EUR",
  updatedAt: "2026-12-15",
  raised: 117000,
  deadline: "2027-05-01T00:00:00+02:00",
};
