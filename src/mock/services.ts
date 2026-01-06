import { StatusVariant } from '@/components/Status'

export type ServiceOrder = {
    title: string
    description: string
    value: number
    quantity: number
}

export type ServiceProps = {
    id: string
    title: string
    client: string
    status: StatusVariant
    value: number
    discount?: number
    services: ServiceOrder[]
    createdAt: Date
    updatedAt: Date
}

export const servicesMock: ServiceProps[] = [
    {
        id: 'a1f9c3',
        title: 'Desenvolvimento de aplicativo de loja online',
        client: 'Soluções Tecnológicas Beta',
        status: 'approved',
        value: 2680000,
        discount: 5,
        services: [
            {
                title: 'Frontend Mobile',
                description: 'Desenvolvimento do app em React Native',
                value: 1200000,
                quantity: 1,
            },
            {
                title: 'Backend',
                description: 'API e regras de negócio',
                value: 830000,
                quantity: 1,
            },
            {
                title: 'Publicação',
                description: 'Deploy nas lojas',
                value: 200000,
                quantity: 1,
            },
            {
                title: 'Design de UI/UX',
                description: 'Criação de telas e experiência do usuário',
                value: 150000,
                quantity: 1,
            },
            {
                title: 'Testes e QA',
                description: 'Testes funcionais e correção de bugs',
                value: 300000,
                quantity: 1,
            },
        ],
        createdAt: new Date('2024-01-10'),
        updatedAt: new Date('2024-02-05'),
    },
    {
        id: 'b7d4e2',
        title: 'Consultoria em marketing digital',
        client: 'Marketing Wizards',
        status: 'draft',
        value: 400000,
        discount: 3,
        services: [
            {
                title: 'Planejamento estratégico',
                description: 'Análise de mercado e concorrência',
                value: 200000,
                quantity: 1,
            },
            {
                title: 'Gestão de campanhas',
                description: 'Google Ads e Meta Ads',
                value: 100000,
                quantity: 2,
            },
        ],
        createdAt: new Date('2024-02-01'),
        updatedAt: new Date('2024-02-12'),
    },
    {
        id: 'c9a812',
        title: 'Serviços de SEO',
        client: 'SEO Masters',
        status: 'sent',
        value: 350000,
        services: [
            {
                title: 'SEO On-page',
                description: 'Otimização de conteúdo',
                value: 150000,
                quantity: 1,
            },
            {
                title: 'SEO Técnico',
                description: 'Performance e indexação',
                value: 200000,
                quantity: 1,
            },
        ],
        createdAt: new Date('2024-02-15'),
        updatedAt: new Date('2024-02-20'),
    },
    {
        id: 'd3f6b1',
        title: 'Criação de conteúdo',
        client: 'Content Creators',
        status: 'draft',
        value: 250000,
        services: [
            {
                title: 'Artigos para blog',
                description: 'Conteúdo otimizado para SEO',
                value: 50000,
                quantity: 5,
            },
        ],
        createdAt: new Date('2025-04-15'),
        updatedAt: new Date('2025-06-20'),
    },
    {
        id: 'e8c421',
        title: 'Gestão de redes sociais',
        client: 'Social Experts',
        status: 'declined',
        value: 180000,
        services: [
            {
                title: 'Planejamento mensal',
                description: 'Calendário editorial',
                value: 80000,
                quantity: 1,
            },
            {
                title: 'Criação de posts',
                description: 'Design + copy',
                value: 25000,
                quantity: 4,
            },
        ],
        createdAt: new Date('2026-01-05'),
        updatedAt: new Date('2024-01-06'),
    },
]
