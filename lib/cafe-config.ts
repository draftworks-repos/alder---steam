export interface CafeConfig {
  /** Replace with your cafe name */
  name: string;
  /** Replace with your city */
  city: string;
  /** Short hero subtitle */
  tagline: string;
  /** Replace with your display phone number */
  phoneDisplay: string;
  /** Replace with your raw dialable phone number */
  phoneRaw: string;
  /** Replace with your street address */
  address: string;
  /** Replace with your opening hours */
  hours: string;
  /** Short hours line for compact cards */
  hoursShort: string;
  /** Replace with your Google Maps or Apple Maps link */
  mapLink: string;
  /** Replace with your cafe email if you wish to display it in the footer */
  email: string;
  /** Year shown in the copyright line */
  copyrightYear: number;
}

export const CAFE_CONFIG: CafeConfig = {
  name: 'Alder & Steam',
  city: 'Portland',
  tagline: 'Small-batch coffee, laminated pastry, and sunlit seasonal plates.',
  phoneDisplay: '(503) 555-0194',
  phoneRaw: '+15035550194',
  address: '418 NW 11th Ave, Portland, OR 97209',
  hours: 'Daily, 7:00 AM – 6:00 PM',
  hoursShort: 'Open daily 7am – 6pm',
  mapLink: 'https://maps.google.com/?q=418+NW+11th+Ave,+Portland,+OR+97209',
  email: 'hello@alderandsteam.example',
  copyrightYear: 2026,
};
