/** Voluntary giving — amounts are in Naira (NGN). */
export const supportConfig = {
  currency: "NGN" as const,
  currencySymbol: "₦",
  /** TODO(content): suggested amounts once agreed by Adore. Empty = custom amount only. */
  presetAmounts: [] as number[],
  minAmount: 100,
  maxAmount: 10_000_000,
};

/** Bank-transfer details as shown to visitors. Values come from server env — see src/server/giving.ts. */
export interface TransferDetails {
  bankName: string;
  accountName: string;
  accountNumber: string;
}

/**
 * Major contributions — wording supplied by Adore, rendered verbatim.
 * The threshold matches `supportConfig.maxAmount`: the transfer form accepts up to and including it.
 * `instruction` is the single source for this sentence: the Support panel and the giving form's amount error both use it.
 * The only contact route shown is the team inbox already published in `site.contactEmail`.
 */
export const majorContributions = {
  eyebrow: "For contributions above",
  threshold: "₦10,000,000",
  appreciation: "We appreciate your generosity and commitment to the vision of Adore Worship Movement.",
  instruction: "For contributions exceeding ₦10,000,000, please contact the Adore Worship Movement team directly for coordination.",
  contactLabel: "Adore Worship Movement team",
};
