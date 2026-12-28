import type { Metadata } from 'next'
import Link from 'next/link'
import { PageShell } from '@/components/PageShell'
import { PageHeader } from '@/components/PageHeader'

export const metadata: Metadata = {
    title: 'Triple Stumper Questions | Hard Jeopardy Clues to Practice - trivrdy',
    description: 'Use trivrdy’s Triple Stumpers mode to practice harder original clues and find topics to review.',
    alternates: {
        canonical: 'https://trivrdy.com/triple-stumper-questions',
    },
    openGraph: {
        title: 'Triple Stumper Questions | Hard Jeopardy Clues to Practice - trivrdy',
        description: 'Use trivrdy’s Triple Stumpers mode to practice harder original clues and find topics to review.',
        url: 'https://trivrdy.com/triple-stumper-questions',
        type: 'article',
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Triple Stumper Questions | Hard Jeopardy Clues to Practice - trivrdy',
        description: 'Use trivrdy’s Triple Stumpers mode to practice harder original clues and find topics to review.',
    },
}

export default function TripleStumperQuestionsPage() {
    return (
        <PageShell variant="narrow">
            <PageHeader
                kicker="Advanced Study"
                title="Why triple stumper questions are useful for serious Jeopardy practice"
                subtitle="On TV, a triple stumper is a clue all three contestants miss. In trivrdy, Triple Stumpers is a set of harder original clues. They surface harder categories, obscure facts, and clue wording that expose weak spots."
            />

            <section className="grid gap-6 md:grid-cols-3">
                <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                    <h2 className="text-xl font-semibold text-slate-900">Harder clue pool</h2>
                    <p className="mt-3 text-slate-700 leading-7">
                        You spend less time on clues you already know and more time on the edges of your knowledge.
                    </p>
                </article>

                <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                    <h2 className="text-xl font-semibold text-slate-900">Better review material</h2>
                    <p className="mt-3 text-slate-700 leading-7">
                        A missed hard clue usually teaches more than another easy correct answer.
                    </p>
                </article>

                <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                    <h2 className="text-xl font-semibold text-slate-900">Category signal</h2>
                    <p className="mt-3 text-slate-700 leading-7">
                        Patterns in triple stumpers show which categories deserve deeper study sessions.
                    </p>
                </article>
            </section>

            <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
                <h2 className="text-2xl font-semibold text-slate-900">When should you use them?</h2>
                <p className="mt-3 text-slate-700 leading-7">
                    Add triple stumpers after you already have a stable study routine. They work best as advanced reps layered on top of
                    category practice and daily challenge review, not as your only study mode.
                </p>
                <Link href="/practice/triple-stumpers" className="mt-5 inline-flex font-medium text-blue-700 hover:text-blue-900">
                    Practice triple stumpers on trivrdy
                </Link>
            </section>
        </PageShell>
    )
}
