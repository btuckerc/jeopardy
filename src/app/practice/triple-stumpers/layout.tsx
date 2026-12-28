import type { Metadata } from 'next'

export const metadata: Metadata = {
    title: 'Triple Stumper Questions | Hard Jeopardy Practice - trivrdy',
    description: 'Use trivrdy’s Triple Stumpers mode to practice harder original clues and find topics to review.',
    alternates: {
        canonical: 'https://trivrdy.com/practice/triple-stumpers',
    },
    openGraph: {
        title: 'Triple Stumper Questions | Hard Jeopardy Practice - trivrdy',
        description: 'Use trivrdy’s Triple Stumpers mode to practice harder original clues and find topics to review.',
        url: 'https://trivrdy.com/practice/triple-stumpers',
        type: 'website',
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Triple Stumper Questions | Hard Jeopardy Practice - trivrdy',
        description: 'Use trivrdy’s Triple Stumpers mode to practice harder original clues and find topics to review.',
    },
}

export default function TripleStumpersLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return children
}
