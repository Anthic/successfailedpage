"use client";

function goBack() {
  window.history.back();
}

function StripeIcon() {
  return (
    <div className="relative flex h-20 w-20 items-center justify-center">
      <div className="absolute inset-0 rounded-full bg-sky-400/20 blur-xl" />
      <div className="relative flex h-16 w-16 items-center justify-center rounded-full border border-sky-300/50 bg-sky-300/15">
        <svg
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className="text-sky-100"
        >
          <path
            d="M20 7L9.5 17.5L4 12"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
}

export default function StripeSuccessPage() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#081018] text-white">
      <div className="absolute inset-0">
        <div className="absolute -left-20 top-14 h-80 w-80 rounded-full bg-sky-400/25 blur-[140px]" />
        <div className="absolute right-6 top-24 h-72 w-72 rounded-full bg-cyan-300/20 blur-[120px]" />
        <div className="absolute bottom-0 left-1/2 h-72 w-160 -translate-x-1/2 rounded-full bg-blue-200/10 blur-[160px]" />
      </div>

      <main className="relative z-10 mx-auto flex w-full max-w-3xl flex-col gap-8 px-6 py-16">
        <span className="w-fit rounded-full border border-sky-200/30 bg-sky-200/10 px-4 py-1 text-xs uppercase tracking-[0.2em] text-sky-100/80">
          Stripe Setup Success
        </span>

        <div className="rounded-3xl border border-white/10 bg-white/10 p-8 shadow-2xl shadow-sky-500/10 backdrop-blur">
          <StripeIcon />
          <h1 className="mt-6 font-display text-3xl text-white sm:text-4xl">
            Setup Successful.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-white/70">
            Your payment setup was completed successfully. A confirmation email has
            been sent and your subscription is active.
          </p>
{/* 
          <button
            type="button"
            onClick={goBack}
            className="mt-8 inline-flex items-center justify-center rounded-full border border-white/20 bg-white/10 px-6 py-3 text-sm font-medium text-white transition hover:border-sky-200/60 hover:bg-sky-200/10"
          >
            Back
          </button> */}
        </div>
      </main>
    </div>
  );
}
