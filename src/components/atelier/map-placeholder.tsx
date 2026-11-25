export function MapPlaceholder() {
  return (
    <div
      role="img"
      aria-label="Map placeholder for Chandigarh, India; no studio street address is specified"
      className="studio-map-grid relative flex min-h-[300px] items-end overflow-hidden border border-border bg-secondary p-6 sm:min-h-[380px]"
    >
      <div className="relative z-10 max-w-xs border border-border bg-background/95 p-5">
        <p className="text-[10px] font-semibold uppercase tracking-[0.13em] text-muted-foreground">
          Location preview only
        </p>
        <p className="mt-2 font-display text-2xl text-foreground">Chandigarh, India</p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          No physical studio address is provided for this portfolio concept.
        </p>
      </div>
      <span aria-hidden="true" className="absolute right-[17%] top-[22%] size-3 rounded-full bg-bronze ring-8 ring-bronze/20" />
    </div>
  );
}