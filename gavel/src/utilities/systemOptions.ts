const systemOptions = Intl.DateTimeFormat().resolvedOptions();

export function systemOptionsLocale(): string {
  return systemOptions.locale;
}

export function systemOptionsTimezone(): string {
  return systemOptions.timeZone;
}