import { Link } from "@tanstack/react-router";
import { useEffect, useRef, type KeyboardEvent as ReactKeyboardEvent } from "react";
import { ChevronLeft, ChevronRight, ExternalLink, Film, Instagram, X } from "lucide-react";
import { instagramEmbedUrl, site, type GalleryItem, type Service } from "@/content/site";
import { useSplashDone } from "@/hooks/use-splash-done";

export function HeroAutoplayVideo({ src, poster }: { src: string; poster: string }) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const inViewRef = useRef(true);
  const splashDone = useSplashDone();

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    // Enforce muted & playsInline attributes on the DOM node for iOS Safari / Android Chrome autoplay.
    el.muted = true;
    el.defaultMuted = true;
    el.setAttribute("muted", "");
    el.setAttribute("playsinline", "");

    if (!splashDone) {
      el.pause();
      return;
    }

    const tryPlay = () => {
      el.muted = true;
      void el.play().catch(() => {});
    };

    if (typeof IntersectionObserver === "undefined") {
      tryPlay();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          inViewRef.current = entry.isIntersecting;
          if (entry.isIntersecting) {
            tryPlay();
          } else {
            el.pause();
          }
        }
      },
      { threshold: 0.25 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [src, splashDone]);

  return (
    <div className="aspect-[4/5] w-full overflow-hidden rounded-xl bg-muted shadow-card">
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        autoPlay={splashDone}
        loop
        muted
        playsInline
        preload={splashDone ? "metadata" : "none"}
        disablePictureInPicture
        controlsList="nodownload"
        onCanPlay={() => {
          const el = videoRef.current;
          if (el && splashDone && inViewRef.current) {
            el.muted = true;
            void el.play().catch(() => {});
          }
        }}
        aria-label={`${site.name} showcase video`}
        className="pointer-events-none h-full w-full object-cover"
      />
    </div>
  );
}

export function GalleryCard({
  item,
  onSelect,
  priority = false,
  compact = false,
}: {
  item: GalleryItem;
  onSelect: () => void;
  priority?: boolean;
  compact?: boolean;
}) {
  const isReel = item.source === "reel" || item.type === "video";
  return (
    <button
      type="button"
      onClick={onSelect}
      className="group flex w-full flex-col text-left focus-visible:outline-none"
      aria-label={`${item.title} — view larger`}
    >
      <div
        className={`relative w-full overflow-hidden bg-muted shadow-card ${compact ? "rounded-lg" : "rounded-xl"}`}
      >
        <img
          src={item.poster ?? item.src}
          alt={item.title}
          width={item.width}
          height={item.height}
          loading="lazy"
          decoding="async"
          className="aspect-[3/4] w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
        {isReel && (
          <span className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 rounded-full bg-foreground/80 px-2.5 py-1 text-[11px] font-medium tracking-wide text-background backdrop-blur-xs">
            <Film className="h-3 w-3" aria-hidden="true" />
            Reel
          </span>
        )}
      </div>
      <p
        className={`mt-2.5 leading-snug text-foreground group-hover:text-primary transition-colors ${compact ? "line-clamp-2 font-display text-sm" : "font-display text-lg"}`}
      >
        {item.title}
      </p>
      {!compact && (
        <p className="mt-0.5 text-xs text-muted-foreground">
          {item.category}
          {item.highlights?.[0] ? ` · ${item.highlights[0]}` : ""}
        </p>
      )}
    </button>
  );
}

export function CategoryTabs({
  tabs,
  active,
  counts,
  onChange,
  panelId,
  label = "Design categories",
}: {
  tabs: string[];
  active: string;
  counts: Record<string, number>;
  onChange: (category: string) => void;
  panelId?: string;
  label?: string;
}) {
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const handleKeyDown = (e: ReactKeyboardEvent<HTMLButtonElement>, currentIndex: number) => {
    let nextIndex: number | null = null;
    if (e.key === "ArrowRight") nextIndex = (currentIndex + 1) % tabs.length;
    else if (e.key === "ArrowLeft") nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
    else if (e.key === "Home") nextIndex = 0;
    else if (e.key === "End") nextIndex = tabs.length - 1;

    if (nextIndex === null) return;
    e.preventDefault();
    const nextTab = tabs[nextIndex];
    if (!nextTab) return;
    onChange(nextTab);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <div
      className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 md:mx-0 md:px-0"
      role="tablist"
      aria-label={label}
    >
      {tabs.map((cat, idx) => {
        const count = counts[cat] ?? 0;
        const selected = active === cat;
        return (
          <button
            key={cat}
            ref={(el) => {
              tabRefs.current[idx] = el;
            }}
            id={`${panelId ?? "cat"}-tab-${idx}`}
            type="button"
            role="tab"
            aria-selected={selected}
            aria-controls={panelId}
            tabIndex={selected ? 0 : -1}
            onClick={() => onChange(cat)}
            onKeyDown={(e) => handleKeyDown(e, idx)}
            className={`inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-full border px-4 text-sm transition-colors ${
              selected
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-card hover:bg-secondary"
            }`}
          >
            <span>{cat}</span>
            <span
              className={`text-xs tabular-nums ${selected ? "opacity-85" : "text-muted-foreground"}`}
            >
              {count}
            </span>
          </button>
        );
      })}
    </div>
  );
}

export function ServiceCard({
  service,
  headingLevel = "h3",
  imageAspectClass = "aspect-[16/10]",
  actionVariant = "links",
}: {
  service: Service;
  headingLevel?: "h2" | "h3";
  imageAspectClass?: string;
  actionVariant?: "links" | "buttons";
}) {
  const Heading = headingLevel;
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card">
      {service.image && (
        <img
          src={service.image}
          alt={service.name}
          width={service.imageWidth ?? 1024}
          height={service.imageHeight ?? 1536}
          loading="lazy"
          decoding="async"
          className={`${imageAspectClass} w-full object-cover object-top`}
        />
      )}
      <div className="flex flex-1 flex-col p-5">
        <Heading className="font-display text-2xl font-semibold">{service.name}</Heading>
        <p className="mt-1.5 flex-1 text-sm leading-relaxed text-muted-foreground">
          {service.description}
        </p>
        {actionVariant === "buttons" ? (
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <Link to="/enquiry" search={{ service: service.name }} className="btn-primary">
              Enquire now
            </Link>
            {service.category && (
              <Link to="/gallery" search={{ category: service.category }} className="btn-outline">
                View designs
              </Link>
            )}
          </div>
        ) : (
          <div className="mt-2 flex flex-wrap gap-4 pt-1">
            <Link
              to="/enquiry"
              search={{ service: service.name }}
              className="inline-flex min-h-11 items-center text-sm font-medium text-primary hover:underline"
            >
              Enquire now
            </Link>
            {service.category && (
              <Link
                to="/gallery"
                search={{ category: service.category }}
                className="inline-flex min-h-11 items-center text-sm text-muted-foreground hover:text-foreground"
              >
                View {service.category}
              </Link>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

export function GalleryLightbox({
  items,
  index,
  onChangeIndex,
  onClose,
}: {
  items: GalleryItem[];
  index: number | null;
  onChangeIndex: (next: number) => void;
  onClose: () => void;
}) {
  const cur = index === null ? null : items[index];
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    const isOpen = index !== null;
    if (isOpen && !wasOpenRef.current) {
      previousFocusRef.current =
        document.activeElement instanceof HTMLElement ? document.activeElement : null;
    } else if (!isOpen && wasOpenRef.current) {
      const prev = previousFocusRef.current;
      previousFocusRef.current = null;
      if (prev && prev.isConnected) {
        requestAnimationFrame(() => prev.focus());
      }
    }
    wasOpenRef.current = isOpen;
  }, [index]);

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key === "ArrowRight") {
        onChangeIndex((index + 1) % items.length);
        return;
      }
      if (e.key === "ArrowLeft") {
        onChangeIndex((index - 1 + items.length) % items.length);
        return;
      }
      if (e.key === "Tab" && dialogRef.current) {
        const focusable = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
          ),
        ).filter((el) => {
          const style = getComputedStyle(el);
          return style.display !== "none" && style.visibility !== "hidden";
        });
        if (focusable.length === 0) return;
        const first = focusable[0]!;
        const last = focusable[focusable.length - 1]!;
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [index, items.length, onChangeIndex, onClose]);

  if (!cur || index === null) return null;

  const embedUrl = cur.type === "video" ? instagramEmbedUrl(cur.src) : null;
  const igTarget =
    cur.instagramUrl ?? (cur.source === "reel" ? site.instagramReelsUrl : site.instagramUrl);

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={cur.title}
      className="fixed inset-0 z-50 flex flex-col bg-foreground/95 text-background"
    >
      <div className="flex items-center justify-between gap-4 border-b border-background/10 px-4 py-3">
        <div className="min-w-0">
          <p className="truncate font-display text-xl md:text-2xl">{cur.title}</p>
          <p className="text-xs text-background/70">
            {cur.category}
            {cur.source === "reel" ? " · Instagram Reel showcase" : ""}
            <span className="ml-2 tabular-nums">
              ({index + 1} / {items.length})
            </span>
          </p>
        </div>
        <button
          type="button"
          autoFocus
          onClick={onClose}
          aria-label="Close"
          className="grid h-11 w-11 shrink-0 place-items-center rounded-full hover:bg-background/10"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <div
        className="relative flex min-h-0 flex-1 items-center justify-center px-12 py-4"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        {cur.type === "video" ? (
          embedUrl ? (
            <iframe
              src={embedUrl}
              title={cur.title}
              className="aspect-[9/16] h-full max-h-[70vh] w-auto max-w-full rounded-xl bg-background"
              allowFullScreen
              loading="lazy"
            />
          ) : (
            <video
              src={cur.src}
              poster={cur.poster}
              controls
              playsInline
              className="max-h-full max-w-full rounded-xl"
            >
              Unable to load video.
            </video>
          )
        ) : (
          <img
            src={cur.src}
            alt={cur.title}
            width={cur.width ?? 1024}
            height={cur.height ?? 1536}
            decoding="async"
            className="max-h-full max-w-full rounded-xl object-contain"
          />
        )}
        {items.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => onChangeIndex((index - 1 + items.length) % items.length)}
              aria-label="Previous"
              className="absolute left-2 grid h-11 w-11 place-items-center rounded-full bg-background/15 text-background transition-colors hover:bg-background/25 md:left-4"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onChangeIndex((index + 1) % items.length)}
              aria-label="Next"
              className="absolute right-2 grid h-11 w-11 place-items-center rounded-full bg-background/15 text-background transition-colors hover:bg-background/25 md:right-4"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </>
        )}
      </div>

      <div className="mx-auto flex w-full max-w-2xl flex-col items-center gap-3 border-t border-background/10 px-4 py-4 text-center">
        <p className="text-sm text-background/85">{cur.description}</p>
        {cur.highlights && cur.highlights.length > 0 && (
          <div className="flex flex-wrap justify-center gap-1.5">
            {cur.highlights.map((h) => (
              <span
                key={h}
                className="rounded-full border border-background/20 bg-background/10 px-3 py-0.5 text-xs text-background/90"
              >
                {h}
              </span>
            ))}
          </div>
        )}
        <div className="mt-1 flex flex-wrap justify-center gap-3">
          <Link
            to="/enquiry"
            search={{ design: cur.title }}
            onClick={onClose}
            className="btn-primary"
          >
            Enquire about this design
          </Link>
          <a
            href={igTarget}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-background/40 px-5 text-sm font-medium text-background transition-colors hover:bg-background/10"
          >
            <Instagram className="h-4 w-4" aria-hidden="true" />
            {cur.instagramUrl ? "View Instagram post" : `View on @${site.instagramHandle}`}
            <ExternalLink className="h-3.5 w-3.5 opacity-75" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
