import Link from "next/link";

export const metadata = { title: "Publish Grandmaster Chess on Google Play" };

const steps = [
  {
    t: "1. Deploy this app on HTTPS",
    d: "Host the Next.js app (with its PostgreSQL database) on a public https:// domain, e.g. chess.yourdomain.com. The app is already a Progressive Web App (manifest, service worker, 192/512 icons) so it passes Play's Trusted Web Activity requirements.",
  },
  {
    t: "2. Create a Google Play developer account",
    d: "Register at play.google.com/console (one-time US$25 fee) and verify your identity.",
  },
  {
    t: "3. Build the Android app bundle (.aab)",
    d: "The easiest route is PWABuilder or Google's Bubblewrap. Both wrap your website into a Trusted Web Activity — a real Android app that opens your chess game full-screen and still works offline.",
    code: `npm i -g @bubblewrap/cli
bubblewrap init --manifest=https://YOUR-DOMAIN/manifest.webmanifest
bubblewrap build        # creates app-release-bundle.aab`,
  },
  {
    t: "4. Link your site to the app (Digital Asset Links)",
    d: "Set these two environment variables on your server. The file is then served automatically at /.well-known/assetlinks.json, which removes the browser address bar in the Play Store app.",
    code: `ANDROID_PACKAGE_NAME=com.yourname.grandmasterchess
ANDROID_SHA256_FINGERPRINTS=AA:BB:...   # Play Console → Setup → App signing`,
  },
  {
    t: "5. Prepare the store listing",
    d: "Upload the 512×512 icon (/icon-512.png), a 1024×500 feature graphic, at least 2 phone screenshots, a short + long description and a privacy-policy URL (required because the app has user accounts).",
  },
  {
    t: "6. Upload & publish",
    d: "Create the app in Play Console → Production → Create release → upload the .aab. Complete Content rating, Data safety (email, name, profile photo, game data) and Target audience forms. New personal accounts must run a closed test with 12+ testers for 14 days before going to production. Then submit for review.",
  },
  {
    t: "7. Turn on social login",
    d: "Create OAuth apps and add the keys as environment variables. Use these redirect URLs (replace the domain):",
    code: `Google   → https://YOUR-DOMAIN/api/auth/oauth/google/callback    GOOGLE_CLIENT_ID / GOOGLE_CLIENT_SECRET
Facebook → https://YOUR-DOMAIN/api/auth/oauth/facebook/callback  FACEBOOK_CLIENT_ID / FACEBOOK_CLIENT_SECRET
X        → https://YOUR-DOMAIN/api/auth/oauth/twitter/callback   TWITTER_CLIENT_ID / TWITTER_CLIENT_SECRET`,
  },
];

export default function PlayStoreGuide() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-8">
      <Link href="/" className="text-sm text-amber-300 hover:underline">
        ← Back to the game
      </Link>
      <h1 className="mt-3 text-3xl font-extrabold text-white">Publish on Google Play Store</h1>
      <p className="mt-2 text-slate-300">
        Grandmaster Chess is a installable web app (PWA). Follow these steps to ship it as an Android app so players
        all over the world can download it.
      </p>
      <div className="mt-6 space-y-4">
        {steps.map((s) => (
          <section key={s.t} className="rounded-xl border border-slate-700 bg-slate-900/70 p-4">
            <h2 className="font-bold text-amber-300">{s.t}</h2>
            <p className="mt-1 text-sm text-slate-300">{s.d}</p>
            {s.code && (
              <pre className="scroll-thin mt-2 overflow-x-auto rounded-lg bg-black/60 p-3 text-xs text-emerald-300">
                {s.code}
              </pre>
            )}
          </section>
        ))}
      </div>
      <section className="mt-6 rounded-xl border border-slate-700 bg-slate-900/70 p-4 text-sm text-slate-300">
        <h2 className="font-bold text-amber-300">What is already built in</h2>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li>Online multiplayer (quick match, invite link, game code) + Elo ratings and world leaderboard</li>
          <li>Offline play: vs computer (3 levels) and pass &amp; play, cached by a service worker</li>
          <li>Login: Google/Gmail, Facebook, X (Twitter), email &amp; guest</li>
          <li>Share/invite: WhatsApp, Facebook, X, Gmail and the native share sheet</li>
          <li>8 board themes, 7 piece styles, 3D board, rotating legends in the four corners</li>
        </ul>
      </section>
    </main>
  );
}
