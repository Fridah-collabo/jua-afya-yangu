/** Swahili labels for filter options returned by GET /api/diseases/meta/filters. */
export const CATEGORY_LABELS_SW = [
  { value: "COMMUNICABLE", labelSw: "Magonjwa ya kuambukiza" },
  { value: "NCD", labelSw: "Magonjwa yasiyoambukiza" },
  { value: "CHILD_UNDER5", labelSw: "Watoto chini ya miaka 5" },
  { value: "OTHER", labelSw: "Mengineyo" },
] as const;

export const AGE_GROUP_LABELS_SW = [
  { value: "INFANT", labelSw: "Watoto wachanga (miaka 0–5)" },
  { value: "CHILD", labelSw: "Watoto (miaka 6–12)" },
  { value: "TEEN", labelSw: "Vijana (miaka 13–19)" },
  { value: "ADULT", labelSw: "Watu wazima (miaka 20–59)" },
  { value: "ELDERLY", labelSw: "Wazee (miaka 60+)" },
] as const;

export const GENDER_LABELS_SW = [
  { value: "ALL", labelSw: "Wote" },
  { value: "MALE", labelSw: "Wanaume" },
  { value: "FEMALE", labelSw: "Wanawake" },
] as const;

export const MESSAGES_SW = {
  internal: "Kuna hitilafu upande wetu. Tafadhali jaribu tena baadaye.",
  notFoundRoute: "Ukurasa huu hauko.",
  tooManyRequests: "Maombi ni mengi mno. Tafadhali subiri kidogo kisha ujaribu tena.",
  unauthorized: "Tafadhali ingia kwenye akaunti yako kwanza.",
  invalidCredentials: "Barua pepe au nenosiri si sahihi.",
  emailTaken: "Barua pepe hii tayari imesajiliwa.",
  diseaseNotFound: "Ugonjwa huu haujapatikana.",
  placeNotFound: "Hospitali hii haijapatikana.",
  dbUnavailable: "Hifadhidata haipatikani kwa sasa.",
  googleUpstream: "Huduma ya ramani haipatikani kwa sasa. Tafadhali jaribu tena.",
  invalidJson: "Data uliyotuma haisomeki.",
} as const;
