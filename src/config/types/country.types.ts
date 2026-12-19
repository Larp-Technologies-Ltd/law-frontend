export interface Country {
  id: string;
  code: string;
  name: string;
  nativeName?: string;
  flag?: string;
  officialLanguage: string;
};

export interface CountryOption {
  value: string;
  label: string;
  code: string;
};
