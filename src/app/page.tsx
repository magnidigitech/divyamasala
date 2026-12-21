import Image from "next/image";

export default function Home() {
  const year = new Date().getFullYear();

  return (
    <div className="relative isolate flex min-h-dvh flex-col overflow-x-clip">
      {/* Subtle spice background photo with soft warm cream overlay */}
      <div
        className="pointer-events-none fixed inset-0 z-0"
        aria-hidden="true"
      >
        <Image
          src="/images/spices-hero.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-100 saturate-95"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#fff9eb]/72 via-[#fff6df]/62 to-[#fdebb9]/74" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,251,240,0.58)_0%,rgba(255,244,214,0.18)_62%,rgba(253,234,181,0.32)_100%)]" />
      </div>

      {/* Subtle brand top accent line */}
      <div
        className="relative z-10 h-1.5 w-full bg-gradient-to-r from-crimson via-saffron to-crimson"
        aria-hidden="true"
      />

      {/* Centered Temporary Landing Content */}
      <main className="relative z-10 mx-auto flex w-full max-w-4xl flex-1 flex-col items-center justify-center px-6 py-12 text-center sm:px-10">
        {/* Divya Masala Logo */}
        <div className="relative overflow-hidden rounded-3xl border border-saffron/40 shadow-[0_20px_50px_-18px_rgba(179,29,36,0.34)]">
          <Image
            src="/images/divya-logo.jpg"
            alt="Divya Masala — Since 1987, Adding spice to life!"
            width={240}
            height={240}
            priority
            className="h-44 w-44 object-cover sm:h-52 sm:w-52"
          />
        </div>

        {/* Brand Name */}
        <p className="mt-7 font-display text-3xl font-semibold tracking-tight text-espresso sm:text-4xl">
          Divya Masala
        </p>

        {/* Ornamental Divider */}
        <div className="my-7 flex items-center gap-3" aria-hidden="true">
          <span className="h-px w-12 bg-saffron/70 sm:w-16" />
          <span className="h-2 w-2 rotate-45 bg-crimson" />
          <span className="h-px w-12 bg-saffron/70 sm:w-16" />
        </div>

        {/* Large Main Statement */}
        <h1 className="font-display text-4xl font-semibold leading-[1.08] tracking-tight text-espresso sm:text-6xl lg:text-7xl">
          We&apos;re Updating Our Website
          <span className="mt-2 block italic text-crimson">Coming Soon</span>
        </h1>

        {/* Short reassuring line */}
        <p className="mt-7 max-w-md text-sm leading-relaxed text-bark sm:text-base">
          Thank you for your patience. We will be back online shortly.
        </p>
      </main>

      {/* Minimal Footer */}
      <footer className="relative z-10 mx-auto w-full max-w-4xl px-6 py-6 text-center text-xs text-muted">
        &copy; {year} Divya Masala. All rights reserved.
      </footer>
    </div>
  );
}
