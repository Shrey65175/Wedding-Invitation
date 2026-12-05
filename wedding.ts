import { wedding } from "../data/wedding";

const pad = (value: number) => String(value).padStart(2, "0");

/** Google Calendar renders dates in UTC; convert before compacting. */
const toGoogleDate = (date: Date) =>
  `${date.getUTCFullYear()}${pad(date.getUTCMonth() + 1)}${pad(date.getUTCDate())}T${pad(
    date.getUTCHours()
  )}${pad(date.getUTCMinutes())}${pad(date.getUTCSeconds())}Z`;

export const weddingDate = () => new Date(wedding.weddingDateISO);
export const weddingEndDate = () => new Date(wedding.endDateISO);

export const buildGoogleCalendarUrl = () => {
  const start = weddingDate();
  const end = weddingEndDate();
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: `${wedding.groom} & ${wedding.bride} — Wedding`,
    dates: `${toGoogleDate(start)}/${toGoogleDate(end)}`,
    details:
      "With the blessings of Lord Ganesha, the Shinde and Deshmukh families invite you to celebrate the wedding of Ashutosh & Akanksha. Dinner to follow.",
    location: `${wedding.venueName}, ${wedding.venueAddress}`,
    ctz: "Asia/Kolkata",
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
};

const escapeIcs = (value: string) =>
  value.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");

const toIcsDate = (date: Date) => toGoogleDate(date);

const buildIcs = () => {
  const stamp = toIcsDate(new Date());
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Ashutosh Akanksha Wedding//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:ashutosh-akanksha-wedding-${stamp}@wedding`,
    `DTSTAMP:${stamp}`,
    `DTSTART:${toIcsDate(weddingDate())}`,
    `DTEND:${toIcsDate(weddingEndDate())}`,
    `SUMMARY:${escapeIcs(`${wedding.groom} & ${wedding.bride} — Wedding`)}`,
    `DESCRIPTION:${escapeIcs(
      "With the blessings of Lord Ganesha, we invite you to celebrate our wedding. Dinner to follow."
    )}`,
    `LOCATION:${escapeIcs(`${wedding.venueName}, ${wedding.venueAddress}`)}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
};

export const downloadWeddingCalendar = () => {
  const blob = new Blob([buildIcs()], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = "ashutosh-akanksha-wedding.ics";
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
};

export const buildWhatsAppUrl = (message: string) =>
  `https://wa.me/${wedding.phoneRaw}?text=${encodeURIComponent(message)}`;

export const formatRsvpMessage = (values: {
  name: string;
  attending: "yes" | "no";
  guests: number;
  message: string;
}) => {
  const status =
    values.attending === "yes" ? "Joyfully accepting 🎉" : "Regretfully declining 🙏";
  const guestLine =
    values.attending === "yes" ? `\nGuests: ${Math.max(1, values.guests)}` : "";
  return `🙏 Namaste!\n*RSVP — ${wedding.bride} & ${wedding.groom} Wedding*\n\nName: ${values.name}${guestLine}\nStatus: ${status}\nMessage: ${values.message || "—"}`;
};
