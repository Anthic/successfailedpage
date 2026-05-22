"use client";

function retryPayment() {
  window.history.back();
}

function StripeFailedIcon() {
  return (
    <div className="relative flex h-20 w-20 items-center justify-center">
      <div className="absolute inset-0 rounded-full bg-rose-400/25 blur-xl" />
      <div className="relative flex h-16 w-16 items-center justify-center rounded-full border border-rose-300/50 bg-rose-300/15">
        <svg
          width="26"
          height="26"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className="text-rose-100"
        >
          <path
            d="M6 6L18 18"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M18 6L6 18"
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

export default function StripeFailedPage() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#13090b] text-white">
      <div className="absolute inset-0">
        <div className="absolute -left-20 top-10 h-80 w-80 rounded-full bg-rose-400/25 blur-[140px]" />
        <div className="absolute right-10 top-24 h-72 w-72 rounded-full bg-amber-300/20 blur-[120px]" />
        <div className="absolute bottom-0 left-1/2 h-72 w-160 -translate-x-1/2 rounded-full bg-red-200/10 blur-[160px]" />
      </div>

      <main className="relative z-10 mx-auto flex w-full max-w-3xl flex-col gap-8 px-6 py-16">
        <span className="w-fit rounded-full border border-rose-200/30 bg-rose-200/10 px-4 py-1 text-xs uppercase tracking-[0.2em] text-rose-100/80">
          Stripe Setup Failed
        </span>

        <div className="rounded-3xl border border-white/10 bg-white/10 p-8 shadow-2xl shadow-rose-500/10 backdrop-blur">
          <StripeFailedIcon />
          <h1 className="mt-6 font-display text-3xl text-white sm:text-4xl">
            Setup failed.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-white/70">
            The payment setup could not be completed. Please try again or use a
            different card.
          </p>

          {/* <button
            type="button"
            onClick={retryPayment}
            className="mt-8 inline-flex items-center justify-center rounded-full bg-rose-300 px-6 py-3 text-sm font-semibold text-rose-950 transition hover:bg-rose-200"
          >
            Payment again
          </button> */}
        </div>
      </main>
    </div>
  );
}
