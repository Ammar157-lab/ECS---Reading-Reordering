interface StrategyGuideProps {
  onStartPractice: () => void;
}

export function StrategyGuide({ onStartPractice }: StrategyGuideProps) {
  return (
    <section className="mx-auto max-w-[1040px] px-4 py-8 sm:px-6 sm:py-10">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold text-sky-800">
            Pre-Class Strategy & Pacing Framework
          </p>
          <h1 className="font-display mt-1 text-3xl font-bold tracking-tight text-slate-900">
            How to Solve Reading Part 2 Under 4 Minutes
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Sentence ordering tests whether you can recognize how English paragraphs connect ideas cleanly. Use this structured anchor-and-link method instead of guessing from memory.
          </p>
        </div>

        <button
          type="button"
          onClick={onStartPractice}
          className="rounded-lg bg-[#0F4C81] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#0B3A63] whitespace-nowrap shrink-0"
        >
          Back to Practice
        </button>
      </div>

      {/* 4-Step Method */}
      <div className="mb-10">
        <h2 className="font-display mb-4 text-lg font-bold text-slate-900">
          01. The Four-Step Cohesion Method
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <p className="font-mono-tabular text-xs font-semibold text-sky-800">
              Step 01
            </p>
            <h3 className="font-display mt-1 text-base font-bold text-slate-900">
              Spot the True Continuation First
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Read the fixed opening anchor carefully, then eliminate any scrambled sentence with a dangling back-reference that cannot yet make sense (such as <em>&ldquo;For this reason&rdquo;</em> or <em>&ldquo;Those results&rdquo;</em>) before a problem has been introduced.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <p className="font-mono-tabular text-xs font-semibold text-sky-800">
              Step 02
            </p>
            <h3 className="font-display mt-1 text-base font-bold text-slate-900">
              Lock Pronouns & Demonstratives
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Match words like <em>this, these, that, they, it, he, she,</em> and <em>there</em> straight back to the exact noun in the preceding sentence (e.g., <em>tourists</em> &rarr; <em>they</em>; <em>your name and address</em> &rarr; <em>this information</em>).
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <p className="font-mono-tabular text-xs font-semibold text-sky-800">
              Step 03
            </p>
            <h3 className="font-display mt-1 text-base font-bold text-slate-900">
              Follow Time & Sequence Markers
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              In instructions, processes, and biographies, track time connectors strictly: <em>First &rarr; Next &rarr; Then &rarr; Once inside &rarr; Before you leave</em>, or historical years moving forward in order.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <p className="font-mono-tabular text-xs font-semibold text-sky-800">
              Step 04
            </p>
            <h3 className="font-display mt-1 text-base font-bold text-slate-900">
              Verify Logical Flow & Full Read-Through
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Check cause-and-effect bridges (<em>As a result, For this reason, This is why</em>) and contrast shifts (<em>However, Yet, Conversely</em>). Always read the entire ordered chain once from top to bottom before submitting.
            </p>
          </div>
        </div>
      </div>

      {/* 4-Minute & 30-Second Pacing Breakdown */}
      <div className="mb-10 rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="font-display text-lg font-bold text-slate-900">
          02. Four-Minute Timer & 30-Second Pacing Breakdown
        </h2>
        <p className="mt-1.5 text-sm text-slate-600">
          Keep a ~30-second cap per link check so you stay decisive and leave time to read the complete passage once at the end.
        </p>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
            <p className="font-mono-tabular text-sm font-bold text-slate-900">
              00:00 – 00:35
            </p>
            <p className="mt-1 text-xs font-semibold text-sky-800">
              Anchor & Slot 1
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
              Read the opening sentence and lock Slot 1 by ruling out any card with ungrounded pronouns.
            </p>
          </div>

          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
            <p className="font-mono-tabular text-sm font-bold text-slate-900">
              00:35 – 03:20
            </p>
            <p className="mt-1 text-xs font-semibold text-sky-800">
              ~30s Per Link Check
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
              Test candidate cards in ~30 seconds per slot using pronoun pairs, definite articles (<em>a card &rarr; the card</em>), and sequence words.
            </p>
          </div>

          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
            <p className="font-mono-tabular text-sm font-bold text-slate-900">
              03:20 – 04:00
            </p>
            <p className="mt-1 text-xs font-semibold text-sky-800">
              Full-Chain Verification
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
              Read the complete passage aloud silently from the anchor through the final slot to catch any abrupt jump before clicking Submit.
            </p>
          </div>
        </div>
      </div>

      {/* Common Traps Table */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="border-b border-slate-200 px-6 py-4">
          <h2 className="font-display text-lg font-bold text-slate-900">
            03. Common Traps to Catch Immediately
          </h2>
        </div>
        <div className="divide-y divide-slate-200">
          <div className="grid grid-cols-1 gap-2 px-6 py-4 sm:grid-cols-3 sm:gap-6">
            <p className="text-sm font-semibold text-slate-900">
              Indefinite vs. Definite Noun Trap
            </p>
            <p className="text-sm text-slate-600 sm:col-span-2">
              <em>&ldquo;a visitor&rsquo;s identity card&rdquo;</em> introduces the item for the first time; <em>&ldquo;the card&rdquo;</em> or <em>&ldquo;that card&rdquo;</em> must always come afterward.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-2 px-6 py-4 sm:grid-cols-3 sm:gap-6">
            <p className="text-sm font-semibold text-slate-900">
              Cause-Before-Effect Swap
            </p>
            <p className="text-sm text-slate-600 sm:col-span-2">
              Sentences starting with <em>&ldquo;As a result&rdquo;</em>, <em>&ldquo;For this reason&rdquo;</em>, or <em>&ldquo;Therefore&rdquo;</em> can never precede the sentence stating the cause.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-2 px-6 py-4 sm:grid-cols-3 sm:gap-6">
            <p className="text-sm font-semibold text-slate-900">
              Scope Narrowing vs. Broadening
            </p>
            <p className="text-sm text-slate-600 sm:col-span-2">
              Reports usually move from a broad problem &rarr; specific evidence or flaw &rarr; proposed fix &rarr; expected outcome.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
