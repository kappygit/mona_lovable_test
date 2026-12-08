import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { Header, Footer, FloatingWhatsApp } from "@/components/site/Layout";
import ImpeccableLiveRoot from "../impeccable/ImpeccableLiveRoot";

const SPLASH_CSS = `
html.mc-skip #splash{display:none!important}
body.mc-lock{overflow:hidden}
#splash{position:fixed;inset:0;z-index:9999;background:#FBF5EC;display:grid;place-items:center;height:100vh;height:100dvh;padding:env(safe-area-inset-top,0px) max(16px,env(safe-area-inset-right,0px)) env(safe-area-inset-bottom,0px) max(16px,env(safe-area-inset-left,0px));touch-action:none;overscroll-behavior:none;overflow:hidden;opacity:1;transition:opacity 0.5s ease}
#splash.mc-out{opacity:0;pointer-events:none}
.mc-splash-box{width:240px;max-width:80vw}
@media(min-width:640px){.mc-splash-box{width:320px}}
.mc-splash-svg{display:block;width:100%;height:auto;overflow:hidden}
.mc-brand{font-family:'Cormorant Garamond',Georgia,'Times New Roman',serif;font-weight:600;opacity:0;transform:translateY(12px)}
.mc-tag{font-family:'Jost','Helvetica Neue',Arial,sans-serif;font-weight:500;opacity:0}
.mc-arch-fill,.mc-arch-solid{opacity:0}
.mc-arch-thread{stroke-dasharray:347;stroke-dashoffset:347;opacity:1}
.mc-arch-mask{stroke-dasharray:347;stroke-dashoffset:347}
.mc-m{stroke-dasharray:128;stroke-dashoffset:128}
.mc-diamond{transform-box:fill-box;transform-origin:center;transform:scale(0);opacity:0}
.mc-bar{stroke-dasharray:44;stroke-dashoffset:44;opacity:0}
.mc-dot{transform-box:fill-box;transform-origin:center;transform:scale(0);opacity:0}
.mc-underline{stroke-dasharray:288;stroke-dashoffset:288}
.mc-needle-arch{opacity:0}
.mc-needle-exit{opacity:0;transform:translate(130px,86px)}
#splash.mc-run .mc-arch-mask{animation:mc-draw-arch 1.2s linear 0s forwards}
#splash.mc-run .mc-arch-dashed{animation:mc-fade-out 0.3s ease 1.4s forwards}
#splash.mc-run .mc-arch-thread{animation:mc-draw-arch 1.2s linear 0s forwards,mc-fade-out 0.35s ease 1.2s forwards}
#splash.mc-run .mc-needle-arch{animation:mc-needle-arch-vis 1.28s linear 0s forwards}
#splash.mc-run .mc-arch-fill{animation:mc-fade-in 0.5s ease 1.2s forwards}
#splash.mc-run .mc-arch-solid{animation:mc-fade-in 0.5s ease 1.2s forwards}
#splash.mc-run .mc-m{animation:mc-draw-m 0.5s cubic-bezier(0.22,1,0.36,1) 1.5s forwards}
#splash.mc-run .mc-bar{animation:mc-fade-in 0.12s ease 1.72s forwards,mc-draw-bar 0.28s ease-out 1.72s forwards}
#splash.mc-run .mc-dot{animation:mc-pop 0.22s ease-out 1.84s forwards}
#splash.mc-run .mc-diamond{animation:mc-pop 0.28s cubic-bezier(0.34,1.56,0.64,1) 1.76s forwards}
#splash.mc-text-run .mc-brand{animation:mc-brand-in 0.5s cubic-bezier(0.22,1,0.36,1) 0s forwards}
#splash.mc-text-run .mc-tag{animation:mc-tag-in 0.45s cubic-bezier(0.22,1,0.36,1) 0.05s forwards}
#splash.mc-text-run .mc-underline{animation:mc-draw-line 0.34s linear 0.3s forwards}
#splash.mc-text-run .mc-needle-exit{animation:mc-needle-exit-move 0.4s linear 0.3s forwards}
#splash.mc-pulse .mc-splash-box{animation:mc-pulse 1.4s ease-in-out infinite}
@media(prefers-reduced-motion:reduce){
  #splash .mc-arch-mask,#splash .mc-m,#splash .mc-bar,#splash .mc-underline{stroke-dashoffset:0!important;animation:none!important}
  #splash .mc-arch-dashed,#splash .mc-arch-thread,#splash .mc-needle-arch,#splash .mc-needle-exit{display:none!important}
  #splash .mc-arch-fill,#splash .mc-arch-solid,#splash .mc-diamond,#splash .mc-dot,#splash .mc-brand,#splash .mc-tag{opacity:1!important;transform:none!important;animation:none!important}
  #splash.mc-out{opacity:0!important;transition:opacity 0.5s ease!important}
}
#splash.mc-reduced .mc-arch-mask,#splash.mc-reduced .mc-m,#splash.mc-reduced .mc-bar,#splash.mc-reduced .mc-underline{stroke-dashoffset:0!important;animation:none!important}
#splash.mc-reduced .mc-arch-dashed,#splash.mc-reduced .mc-arch-thread,#splash.mc-reduced .mc-needle-arch,#splash.mc-reduced .mc-needle-exit{display:none!important}
#splash.mc-reduced .mc-arch-fill,#splash.mc-reduced .mc-arch-solid,#splash.mc-reduced .mc-diamond,#splash.mc-reduced .mc-dot,#splash.mc-reduced .mc-brand,#splash.mc-reduced .mc-tag{opacity:1!important;transform:none!important;animation:none!important}
#splash.mc-reduced.mc-out{opacity:0!important;transition:opacity 0.5s ease!important}
@keyframes mc-draw-arch{from{stroke-dashoffset:347}to{stroke-dashoffset:0}}
@keyframes mc-draw-m{from{stroke-dashoffset:128}to{stroke-dashoffset:0}}
@keyframes mc-draw-bar{from{stroke-dashoffset:44}to{stroke-dashoffset:0}}
@keyframes mc-draw-line{from{stroke-dashoffset:288}to{stroke-dashoffset:0}}
@keyframes mc-fade-in{from{opacity:0}to{opacity:1}}
@keyframes mc-fade-out{from{opacity:1}to{opacity:0}}
@keyframes mc-pop{0%{opacity:0;transform:scale(0)}100%{opacity:1;transform:scale(1)}}
@keyframes mc-brand-in{0%{opacity:0;transform:translateY(12px)}100%{opacity:1;transform:translateY(0)}}
@keyframes mc-tag-in{0%{opacity:0;letter-spacing:14px}100%{opacity:1;letter-spacing:9.5px}}
@keyframes mc-needle-arch-vis{0%{opacity:1}92%{opacity:1}100%{opacity:0}}
@keyframes mc-needle-exit-move{0%{opacity:1;transform:translate(130px,86px)}85%{opacity:1;transform:translate(418px,86px)}100%{opacity:0;transform:translate(465px,86px)}}
@keyframes mc-pulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:0.88;transform:scale(0.985)}}
`;

const SPLASH_MARKUP = `<div class="mc-splash-box" role="status" aria-label="Loading Mohini Creation">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 130" role="img" aria-label="Mohini Creation" class="mc-splash-svg">
<defs>
  <mask id="mc-arch-reveal-mask">
    <path d="M6 110 V50 A44 44 0 0 1 94 50 V110 Z" fill="none" stroke="#fff" stroke-width="5" class="mc-arch-mask"/>
  </mask>
  <g id="mc-needle-gfx" transform="rotate(-22)">
    <path d="M0 0 L-22 -1.7 L-26.5 0 L-22 1.7 Z" fill="#C9A86A" stroke="#7A5A28" stroke-width="0.45" stroke-linejoin="round"/>
    <ellipse cx="-20.5" cy="0" rx="2.1" ry="0.65" fill="#FBF5EC"/>
    <path d="M-21.5 0 Q-28 -3.5 -32 1" fill="none" stroke="#8B2742" stroke-width="0.95"/>
  </g>
</defs>
<g transform="translate(12,8)">
  <path d="M6 110 V50 A44 44 0 0 1 94 50 V110 Z" fill="none" stroke="#B8924A" stroke-width="1.6" stroke-dasharray="6 5" mask="url(#mc-arch-reveal-mask)" class="mc-arch-dashed"/>
  <path d="M6 110 V50 A44 44 0 0 1 94 50 V110 Z" fill="none" stroke="#8B2742" stroke-width="1" class="mc-arch-thread"/>
  <path d="M6 110 V50 A44 44 0 0 1 94 50 V110 Z" fill="none" stroke="#B8924A" stroke-width="1.6" class="mc-arch-solid"/>
  <path d="M13 106 V51 A37 37 0 0 1 87 51 V106 Z" fill="#8B2742" class="mc-arch-fill"/>
  <polygon points="50,20 54,27 50,34 46,27" fill="#E3C27A" class="mc-diamond"/>
  <path d="M32 84 V50 L50 74 L68 50 V84" fill="none" stroke="#FBF5EC" stroke-width="5" stroke-linejoin="miter" stroke-linecap="butt" class="mc-m"/>
  <path d="M28 92 H72" stroke="#E3C27A" stroke-width="1.4" class="mc-bar"/>
  <circle cx="50" cy="98" r="1.8" fill="#E3C27A" class="mc-dot"/>
  <g class="mc-needle-arch">
    <use href="#mc-needle-gfx"/>
    <animateMotion id="mc-arch-motion" path="M6 110 V50 A44 44 0 0 1 94 50 V110 Z" dur="1.2s" begin="indefinite" fill="freeze" rotate="auto" calcMode="linear"/>
  </g>
</g>
<text x="128" y="72" font-size="58" fill="#8B2742" class="mc-brand">Mohini</text>
<line x1="130" y1="86" x2="418" y2="86" stroke="#B8924A" stroke-width="1" class="mc-underline"/>
<text x="131" y="108" font-size="15" letter-spacing="9.5" fill="#B8924A" class="mc-tag">CREATION</text>
<g class="mc-needle-exit">
  <use href="#mc-needle-gfx"/>
</g>
</svg>
</div>`;

const SPLASH_SCRIPT = `(function(){
  var splash = document.getElementById("splash");
  var done = function(){
    document.body.classList.remove("mc-lock");
    document.documentElement.classList.remove("mc-skip");
    if (splash && splash.parentNode) splash.parentNode.removeChild(splash);
    window.__mcSplashDone = true;
    window.dispatchEvent(new Event("splash-done"));
  };
  var seen = false;
  try { seen = sessionStorage.getItem("splashSeen") === "1"; } catch(e){}
  if (!splash || seen) {
    window.__mcSplashDone = true;
    window.dispatchEvent(new Event("splash-done"));
    if (window.__mcAppReady) { done(); }
    else { window.addEventListener("app-ready", function(){ setTimeout(done, 0); }, { once: true }); }
    return;
  }
  try { sessionStorage.setItem("splashSeen", "1"); } catch(e){}
  document.body.classList.add("mc-lock");
  var reduced = typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var t0 = Date.now();
  var minDone = false;
  var winLoaded = document.readyState === "complete";
  var appReady = Boolean(window.__mcAppReady);
  var heroReady = false;
  var closed = false;

  function checkHero(){
    var img = document.querySelector('img[data-hero-image="true"]');
    if (!img || (img.complete && img.naturalWidth > 0)) {
      heroReady = true;
      tryDismiss();
      return;
    }
    img.addEventListener("load", function(){ heroReady = true; tryDismiss(); }, { once: true });
    img.addEventListener("error", function(){ heroReady = true; tryDismiss(); }, { once: true });
  }

  function finish(){
    if (closed) return;
    closed = true;
    splash.classList.remove("mc-pulse");
    splash.classList.add("mc-out");
    setTimeout(done, 520);
  }

  function tryDismiss(){
    if (closed) return;
    if (minDone && winLoaded && appReady && heroReady) {
      finish();
    } else if (minDone && (!winLoaded || !appReady || !heroReady)) {
      splash.classList.add("mc-pulse");
    }
  }

  if (!winLoaded) {
    window.addEventListener("load", function(){ winLoaded = true; tryDismiss(); }, { once: true });
  }
  if (appReady) {
    checkHero();
  } else {
    window.addEventListener("app-ready", function(){ appReady = true; checkHero(); }, { once: true });
  }

  setTimeout(finish, 6000);

  window.addEventListener("pageshow", function(ev){
    if (ev.persisted) finish();
  });

  if (reduced) {
    splash.classList.add("mc-reduced");
    setTimeout(function(){
      minDone = true;
      appReady = true;
      heroReady = true;
      finish();
    }, 800);
    return;
  }

  splash.classList.add("mc-run");
  var motion = document.getElementById("mc-arch-motion");
  if (motion && typeof motion.beginElement === "function") {
    try { motion.beginElement(); } catch(e){}
  }

  var minTimer = false;
  var textDone = false;
  function checkTimeline(){
    if (minTimer && textDone) {
      minDone = true;
      tryDismiss();
    }
  }

  setTimeout(function(){ minTimer = true; checkTimeline(); }, 2600);

  var fontPromise = (document.fonts && document.fonts.ready)
    ? Promise.race([
        document.fonts.ready.catch(function(){}),
        new Promise(function(r){ setTimeout(r, 2500); })
      ])
    : Promise.resolve();

  fontPromise.then(function(){
    var elapsed = Date.now() - t0;
    var waitText = Math.max(0, 1900 - elapsed);
    setTimeout(function(){
      if (closed) return;
      splash.classList.add("mc-text-run");
      setTimeout(function(){
        textDone = true;
        checkTimeline();
      }, 700);
    }, waitText);
  });
})();`;

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    // Replace these placeholders with the app's name and description when first building the app.
    // Each content route, / included, must still set its own head(). Never add og:image or
    // twitter:image here: every page without its own would inherit the root's preview image.
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" },
      { title: "Mohini Creation — Custom Designer Stitching" },
      {
        name: "description",
        content:
          "Mohini Creation: custom designer suits, blouses, lehengas, and bridal outfits tailored to your measurements.",
      },
      { property: "og:title", content: "Mohini Creation" },
      {
        property: "og:description",
        content: "Custom designer stitching tailored to your measurements.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Jost:wght@400;500;600&display=swap",
      },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(sessionStorage.getItem("splashSeen")==="1")document.documentElement.className+=" mc-skip"}catch(e){}`,
          }}
        />
        <style dangerouslySetInnerHTML={{ __html: SPLASH_CSS }} />
        <HeadContent />
      </head>
      <body suppressHydrationWarning>
        <div
          id="splash"
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: SPLASH_MARKUP }}
        />
        {children}
        {/* impeccable-live-tanstack-start */}
        <ImpeccableLiveRoot />
        {/* impeccable-live-tanstack-end */}
        <script dangerouslySetInnerHTML={{ __html: SPLASH_SCRIPT }} />
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  useEffect(() => {
    const win = window as Window & { __mcAppReady?: boolean };
    if (!win.__mcAppReady && window.location.pathname !== "/") {
      win.__mcAppReady = true;
      window.dispatchEvent(new Event("app-ready"));
    }
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Header />
      <main className="overflow-x-clip">
        <Outlet />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </QueryClientProvider>
  );
}
