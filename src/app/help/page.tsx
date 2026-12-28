import { studyFaq } from './studyFaq'
import { getAppUser } from '@/lib/clerk-auth'
import HelpClient from './HelpClient'
import { Metadata } from 'next'
import { JsonLd } from '@/components/JsonLd'

export const metadata: Metadata = {
    title: 'Help Center | trivrdy Support & FAQ',
    description: 'Get help with trivrdy, find answers to frequently asked questions, report bugs, and request features. Support for Jeopardy practice and trivia study.',
    keywords: 'trivrdy help, jeopardy study help, trivia app support, trivrdy FAQ, report bug, feature request, trivrdy support, trivia game help',
    openGraph: {
        title: 'Help Center | trivrdy Support & FAQ',
        description: 'Get help with trivrdy, find answers to frequently asked questions, report bugs, and request features.',
        url: 'https://trivrdy.com/help',
        type: 'website',
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Help Center | trivrdy Support & FAQ',
        description: 'Get help with trivrdy, find answers to frequently asked questions, report bugs, and request features.',
    },
    alternates: {
        canonical: 'https://trivrdy.com/help',
    },
}

const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: studyFaq.map(({ question, answer }) => ({
        '@type': 'Question',
        name: question,
        acceptedAnswer: { '@type': 'Answer', text: answer },
    })),
}

const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
        {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: 'https://trivrdy.com',
        },
        {
            '@type': 'ListItem',
            position: 2,
            name: 'Help Center',
            item: 'https://trivrdy.com/help',
        },
    ],
}

export const dynamic = 'force-dynamic'

export default async function HelpPage() {
    const user = await getAppUser()
    
    const supportEmail = process.env.SMTP_USER || null

    return (
        <div className="flex-1 w-full bg-slate-100">
            <div className="relative overflow-hidden surface-immersive text-white border-t border-white/10">
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-100/20 via-transparent to-transparent" />
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-300">Support</p>
                    <h1 className="mt-1.5 text-3xl sm:text-4xl font-bold tracking-tight">Help &amp; Feedback</h1>
                    <p className="mt-2 text-base sm:text-lg text-blue-100 max-w-2xl">
                        Have a question, found a bug, or want to suggest a feature? I&apos;m here to help.
                    </p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-12 sm:pt-8 sm:pb-14">
                <HelpClient user={user} supportEmail={supportEmail} />
            </div>
            <JsonLd data={faqSchema} />
            <JsonLd data={breadcrumbSchema} />
        </div>
    )
}

