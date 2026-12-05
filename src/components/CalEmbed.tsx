// The Cal.com booking calendar, embedded inline (@calcom/embed-react).
// Cal.com draws it in an iframe: picking a day, a time and filling in the booking form
// all happen there, so the site needs no server code or API key for booking.
import Cal, { getCalApi } from '@calcom/embed-react';
import { useEffect, useState } from 'react';

interface Props {
  /** The part after cal.com/, e.g. "nouru-alsalik-275xdj/30min". */
  calLink: string;
  /** Name of the iframe for screen readers (WCAG 4.1.2). */
  title: string;
}

const siteTheme = (): 'dark' | 'light' =>
  document.documentElement.classList.contains('dark') ? 'dark' : 'light';

export default function CalEmbed({ calLink, title }: Props) {
  // Start in the site's current light / dark mode.
  const [theme] = useState(siteTheme);

  useEffect(() => {
    let stop = () => {};
    getCalApi().then((cal) => {
      cal('ui', { theme: siteTheme(), layout: 'month_view', hideEventTypeDetails: false });
      // Follow the site's theme button while the page is open.
      const watch = new MutationObserver(() => cal('ui', { theme: siteTheme() }));
      watch.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
      stop = () => watch.disconnect();
    });
    return () => stop();
  }, []);

  return (
    <Cal
      calLink={calLink}
      style={{ width: '100%', height: '100%', minHeight: '640px', overflow: 'auto' }}
      config={{ layout: 'month_view', theme, iframeAttrs: { title } }}
    />
  );
}
