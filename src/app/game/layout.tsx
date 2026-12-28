import { Metadata } from 'next'
import { JsonLd } from '@/components/JsonLd'

export const metadata: Metadata = {
    title: 'Play Jeopardy-Style Trivia | Free Trivia Game - trivrdy',
    description: 'Play a Jeopardy-style board with original trivia clues, categories, point values and competitive scoring.',
    keywords: 'play jeopardy online, free jeopardy game, online trivia game, jeopardy simulator, jeopardy practice game, trivia game online, play trivia, jeopardy board game',
    openGraph: {
        title: 'Play Jeopardy-Style Trivia | Free Trivia Game - trivrdy',
        description: 'Play a Jeopardy-style board with original trivia clues, categories, point values and competitive scoring.',
        url: 'https://trivrdy.com/game',
        type: 'website',
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Play Jeopardy-Style Trivia | Free Trivia Game - trivrdy',
        description: 'Play a Jeopardy-style board with original trivia clues, categories, point values and competitive scoring.',
    },
    alternates: {
        canonical: 'https://trivrdy.com/game',
    },
}

const gameSchema = {
    '@context': 'https://schema.org',
    '@type': 'Game',
    name: 'Jeopardy Game Mode',
    description: 'Play a Jeopardy-style board with original trivia clues, categories, point values and competitive scoring.',
    url: 'https://trivrdy.com/game',
    applicationCategory: 'EducationalGame',
    gameItem: {
        '@type': 'Thing',
        name: 'Original trivia clues',
    },
    offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
    },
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
            name: 'Play Jeopardy',
            item: 'https://trivrdy.com/game',
        },
    ],
}

export default function GameLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <>
            <JsonLd data={gameSchema} />
            <JsonLd data={breadcrumbSchema} />
            {children}
        </>
    )
}

