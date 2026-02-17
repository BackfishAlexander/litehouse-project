export enum FormValidationMessages {
  Alphanumeric = 'Must contain only letters and/or numbers.',
  BlueConnectPassword = 'Password must have at least 8 characters, 1 special character (@, &, _, ., or -), 1 number, 1 uppercase letter, and 1 lowercase letter.',
  NumbersOnly = 'Must contain only numbers.',
  OverLimit = 'Character limit is reached',
  Required = 'Required.',
  ValueDob = 'Must be a valid date.',
  ValueEmail = 'Must be a valid email address.',
  ValueFormat = 'Value must match the requested format.',
  ValueNumber = 'Must be a valid number.',
  ValueTel = 'Must be a valid phone number.',
  ValidUrl = 'Must be a valid URL.',
}

export enum FooterFinePrintLinks {
  NonDiscriminationPolicy = 'https://www.bluecrossnc.com/policies-best-practices/privacy-policy/non-discrimination-policy-accessibility-services',
  Spanish = 'https://www.bluecrossnc.com/policies-best-practices/privacy-policy/non-discrimination-policy-accessibility-services#spanish',
  Chinese = 'https://www.bluecrossnc.com/policies-best-practices/privacy-policy/non-discrimination-policy-accessibility-services#chinese',
  Vietnamese = 'https://www.bluecrossnc.com/policies-best-practices/privacy-policy/non-discrimination-policy-accessibility-services#vietnamese',
  Korean = 'https://www.bluecrossnc.com/policies-best-practices/privacy-policy/non-discrimination-policy-accessibility-services#korean',
  French = 'https://www.bluecrossnc.com/policies-best-practices/privacy-policy/non-discrimination-policy-accessibility-services#french',
  Arabic = 'https://www.bluecrossnc.com/policies-best-practices/privacy-policy/non-discrimination-policy-accessibility-services#arabic',
  Hmong = 'https://www.bluecrossnc.com/policies-best-practices/privacy-policy/non-discrimination-policy-accessibility-services#hmong',
  Russian = 'https://www.bluecrossnc.com/policies-best-practices/privacy-policy/non-discrimination-policy-accessibility-services#russian',
  Tagalog = 'https://www.bluecrossnc.com/policies-best-practices/privacy-policy/non-discrimination-policy-accessibility-services#tagalog',
  Gujarati = 'https://www.bluecrossnc.com/policies-best-practices/privacy-policy/non-discrimination-policy-accessibility-services#gujarati',
  Khmer = 'https://www.bluecrossnc.com/policies-best-practices/privacy-policy/non-discrimination-policy-accessibility-services#khmer',
  German = 'https://www.bluecrossnc.com/policies-best-practices/privacy-policy/non-discrimination-policy-accessibility-services#german',
  Hindi = 'https://www.bluecrossnc.com/policies-best-practices/privacy-policy/non-discrimination-policy-accessibility-services#hindi',
  Laotian = 'https://www.bluecrossnc.com/policies-best-practices/privacy-policy/non-discrimination-policy-accessibility-services#laotian',
  Japanese = 'https://www.bluecrossnc.com/policies-best-practices/privacy-policy/non-discrimination-policy-accessibility-services#japanese',
  TechnicalInformation = 'https://www.bluecrossnc.com/policies-best-practices/technical-information',
  PrivacyPolicy = 'https://www.bluecrossnc.com/policies-best-practices/privacy-policy',
  TermsOfUse = 'https://www.bluecrossnc.com/policies-best-practices/user-agreement',
  FraudAndAbuse = 'https://www.bluecrossnc.com/policies-best-practices/fraud-abuse',
  LinkedApps = 'https://www.bluecrossnc.com/policies-best-practices/notice-privacy-practices/privacy-notification-linked-apps',
}

const getFullYear = new Date().getFullYear().toString();

export const FooterTexts = {
  FirstParagraph:
    'Blue Cross and Blue Shield of North Carolina does not discriminate on the basis of race, color, national origin, sex, age or disability in its health programs and activities. Learn more about our non-discrimination policy and no-cost services available to you.',
  SecondParagraph: `© ${getFullYear} Blue Cross and Blue Shield of North Carolina. ®, SM Marks of the Blue Cross and Blue Shield Association, an association of independent Blue Cross and Blue Shield Plans. Blue Cross NC is an abbreviation for Blue Cross and Blue Shield of North Carolina. Blue Cross and Blue Shield of North Carolina is an independent licensee of the Blue Cross and Blue Shield Association.`,
};

export enum InputDefaultPlaceholders {
  Dob = 'MM/DD/YYYY',
  Tel = 'XXX-XXX-XXXX',
}
