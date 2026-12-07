import { siInstagram, siTiktok, siSnapchat } from 'simple-icons';

// replace USERNAME with your account name on each platform
const LINKS = [
  [siInstagram, 'https://www.instagram.com/USERNAME'],
  [siTiktok, 'https://www.tiktok.com/@USERNAME'],
  [siSnapchat, 'https://www.snapchat.com/add/USERNAME'],
];

document.querySelector('.social').innerHTML = LINKS.map(([icon, url]) =>
  `<a href="${url}" target="_blank" rel="noopener" aria-label="${icon.title}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${icon.path}" fill="currentColor"/></svg></a>`
).join('');