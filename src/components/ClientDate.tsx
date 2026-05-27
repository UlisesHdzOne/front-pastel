type Props = {
  date: string | Date;
  options?: Intl.DateTimeFormatOptions;
};

export function ClientDate({ date, options }: Props) {
  return (
    <span className="text-xs text-muted-foreground/60" suppressHydrationWarning>
      {new Date(date).toLocaleDateString(undefined, options)}
    </span>
  );
}
