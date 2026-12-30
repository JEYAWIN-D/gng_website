/**
 * Central Verified Company Configuration — Single Source of Truth
 * All phone numbers, emails, addresses, and corporate identifiers
 * are pulled strictly from the supplied GNG Cartons PDF & project brief.
 */
export const COMPANY = {
  name: 'GNG CARTONS PRIVATE LIMITED',
  shortName: 'GNG Cartons',
  cin: 'U21095TZ2017PTC029813',
  incorporationDate: '26 December 2017',
  incorporationYear: 2017,
  reportedOriginYear: '2002',
  roc: 'Coimbatore, Tamil Nadu',
  status: 'Active (subject to latest official verification)',
  gstin: '33AAHCG1263D1Z3',
  email: 'gngcartons@gmail.com',
  website: 'https://www.gngcartons.in',
  websiteDisplay: 'www.gngcartons.in',
  positioning: 'Packaging Expertise. Manufacturing Precision. Industrial Commitment.',
  tagline: 'We lead... Others follow...',
  primaryPhone: '9366634455',
  primaryPhoneFormatted: '+91 93666 34455',
  additionalPhones: ['8668091608', '8668091616', '8668091607'],
  allPhonesFormatted: [
    '+91 93666 34455',
    '+91 86680 91608',
    '+91 86680 91616',
    '+91 86680 91607',
  ],
  whatsappNumber: '919366634455',
  whatsappUrl: 'https://wa.me/919366634455',
  buildWhatsAppUrl(message: string): string {
    return `https://wa.me/${this.whatsappNumber}?text=${encodeURIComponent(message)}`;
  },
  registeredOffice: {
    label: 'Registered Office',
    lines: [
      'D No. 3/188, Gandhi Nagar,',
      'Thorapalli Agraharam (Pennamadam),',
      'Hosur, Krishnagiri, Tamil Nadu – 635109',
    ],
    full: 'D No. 3/188, Gandhi Nagar, Thorapalli Agraharam (Pennamadam), Hosur, Krishnagiri, Tamil Nadu – 635109',
  },
  manufacturingUnit: {
    label: 'Manufacturing Facility',
    lines: [
      'SF No. 927/4 & 930/4A, Bairamangalam Village,',
      'Kelamangalam Road, Denkanikotta Tk.,',
      'Krishnagiri Dt., Hosur, Tamil Nadu – 635113',
    ],
    full: 'SF No. 927/4 & 930/4A, Bairamangalam Village, Kelamangalam Road, Denkanikotta Tk., Krishnagiri Dt., Hosur, Tamil Nadu – 635113',
    note: 'Company profile PDF lists S.No. 927, Bairamangalam Village, PIN 635113. Verify exact survey subdivision against latest company documentation if required for dispatch or statutory records.',
  },
  historyNote:
    'The company profile describes over two decades of manufacturing experience (referencing 2002 as the origin of operations). The present corporate entity, GNG CARTONS PRIVATE LIMITED, was legally incorporated on 26 December 2017.',
  capacityNote:
    'Company requirement documentation references an approximate 1.5 lakh sq. ft. facility footprint and approximately 1,00,000 boxes/day production capacity. These figures are subject to formal company confirmation prior to contractual specification.',
  mapsQueryUrl:
    'https://www.google.com/maps/search/?api=1&query=Bairamangalam+Kelamangalam+Road+Hosur+Tamil+Nadu+635113',
  registeredOfficeMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Thorapalli+Agraharam+Hosur+Tamil+Nadu+635109',
} as const;
