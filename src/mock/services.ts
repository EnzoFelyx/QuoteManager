import { StatusVariant } from '@/components/Status'

export type ServiceOrderProps = {
    id: string
    serviceName: string
    serviceDescription: string
    priceInCents: number
    quantity: number
}

export type ServiceProps = {
    id: string
    title: string
    client: string
    status: StatusVariant
    value: number
    discount?: number
    services: ServiceOrderProps[]
    createdAt: Date
    updatedAt: Date
}

export const servicesMockPTBR: ServiceProps[] = [
    {
        id: 'a1f9c3',
        title: 'Desenvolvimento de aplicativo de loja online',
        client: 'Soluções Tecnológicas Beta',
        status: 'approved',
        value: 2680000,
        discount: 5,
        services: [
            {
                id: 'a1f9c3',
                serviceName: 'Frontend Mobile',
                serviceDescription: 'Desenvolvimento do app em React Native',
                priceInCents: 1200000,
                quantity: 1,
            },
            {
                id: 'a121f9c3',
                serviceName: 'Backend',
                serviceDescription: 'API e regras de negócio',
                priceInCents: 830000,
                quantity: 1,
            },
            {
                id: 'a4341f9c3',
                serviceName: 'Publicação',
                serviceDescription: 'Deploy nas lojas',
                priceInCents: 200000,
                quantity: 1,
            },
            {
                id: 'a14525f9c3',
                serviceName: 'Design de UI/UX',
                serviceDescription: 'Criação de telas e experiência do usuário',
                priceInCents: 150000,
                quantity: 1,
            },
            {
                id: 'a1frwer9c3',
                serviceName: 'Testes e QA',
                serviceDescription: 'Testes funcionais e correção de bugs',
                priceInCents: 300000,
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
                id: 'b7d4e3232',
                serviceName: 'Planejamento estratégico',
                serviceDescription: 'Análise de mercado e concorrência',
                priceInCents: 200000,
                quantity: 1,
            },
            {
                id: 'b7d4313e2',
                serviceName: 'Gestão de campanhas',
                serviceDescription: 'Google Ads e Meta Ads',
                priceInCents: 100000,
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
                id: 'c923a812',
                serviceName: 'SEO On-page',
                serviceDescription: 'Otimização de conteúdo',
                priceInCents: 150000,
                quantity: 1,
            },
            {
                id: 'c9a121812',
                serviceName: 'SEO Técnico',
                serviceDescription: 'Performance e indexação',
                priceInCents: 200000,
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
                id: 'd3f1231236b1',
                serviceName: 'Artigos para blog',
                serviceDescription: 'Conteúdo otimizado para SEO',
                priceInCents: 50000,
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
                id: 'e8c232421',
                serviceName: 'Planejamento mensal',
                serviceDescription: 'Calendário editorial',
                priceInCents: 80000,
                quantity: 1,
            },
            {
                id: 'e8cfd421',
                serviceName: 'Criação de posts',
                serviceDescription: 'Design + copy',
                priceInCents: 25000,
                quantity: 4,
            },
        ],
        createdAt: new Date('2026-01-05'),
        updatedAt: new Date('2024-01-06'),
    },
    {
        id: 'f2a9d1',
        title: 'Manutenção e suporte de aplicativo',
        client: 'AppCare Solutions',
        status: 'approved',
        value: 220000,
        services: [
            {
                id: 'f2a9d1-1',
                serviceName: 'Correções e melhorias',
                serviceDescription: 'Ajustes contínuos e pequenas evoluções',
                priceInCents: 120000,
                quantity: 1,
            },
            {
                id: 'f2a9d1-2',
                serviceName: 'Suporte técnico',
                serviceDescription: 'Atendimento e monitoramento mensal',
                priceInCents: 100000,
                quantity: 1,
            },
        ],
        createdAt: new Date('2024-03-10'),
        updatedAt: new Date('2024-03-25'),
    },
    {
        id: 'g5c7e4',
        title: 'Integração com sistemas externos',
        client: 'Enterprise Connect',
        status: 'sent',
        value: 480000,
        services: [
            {
                id: 'g5c7e4-1',
                serviceName: 'Integração com ERP',
                serviceDescription: 'Sincronização de dados e processos',
                priceInCents: 300000,
                quantity: 1,
            },
            {
                id: 'g5c7e4-2',
                serviceName: 'Integração com gateway de pagamento',
                serviceDescription: 'Pagamentos online e recorrentes',
                priceInCents: 180000,
                quantity: 1,
            },
        ],
        createdAt: new Date('2024-04-05'),
        updatedAt: new Date('2024-04-18'),
    },
]

export const servicesMockENUS: ServiceProps[] = [
    {
        id: 'a1f9c3',
        title: 'Online store app development',
        client: 'Beta Technology Solutions',
        status: 'approved',
        value: 2680000,
        discount: 5,
        services: [
            {
                id: 'a1f9c3',
                serviceName: 'Mobile Frontend',
                serviceDescription: 'App development using React Native',
                priceInCents: 1200000,
                quantity: 1,
            },
            {
                id: 'a121f9c3',
                serviceName: 'Backend',
                serviceDescription: 'API and business rules',
                priceInCents: 830000,
                quantity: 1,
            },
            {
                id: 'a4341f9c3',
                serviceName: 'Publishing',
                serviceDescription: 'Deployment to app stores',
                priceInCents: 200000,
                quantity: 1,
            },
            {
                id: 'a14525f9c3',
                serviceName: 'UI/UX Design',
                serviceDescription: 'Screen design and user experience',
                priceInCents: 150000,
                quantity: 1,
            },
            {
                id: 'a1frwer9c3',
                serviceName: 'Testing and QA',
                serviceDescription: 'Functional testing and bug fixing',
                priceInCents: 300000,
                quantity: 1,
            },
        ],
        createdAt: new Date('2024-01-10'),
        updatedAt: new Date('2024-02-05'),
    },
    {
        id: 'b7d4e2',
        title: 'Digital marketing consulting',
        client: 'Marketing Wizards',
        status: 'draft',
        value: 400000,
        discount: 3,
        services: [
            {
                id: 'b7d4e3232',
                serviceName: 'Strategic planning',
                serviceDescription: 'Market and competitor analysis',
                priceInCents: 200000,
                quantity: 1,
            },
            {
                id: 'b7d4313e2',
                serviceName: 'Campaign management',
                serviceDescription: 'Google Ads and Meta Ads',
                priceInCents: 100000,
                quantity: 2,
            },
        ],
        createdAt: new Date('2024-02-01'),
        updatedAt: new Date('2024-02-12'),
    },
    {
        id: 'c9a812',
        title: 'SEO services',
        client: 'SEO Masters',
        status: 'sent',
        value: 350000,
        services: [
            {
                id: 'c923a812',
                serviceName: 'On-page SEO',
                serviceDescription: 'Content optimization',
                priceInCents: 150000,
                quantity: 1,
            },
            {
                id: 'c9a121812',
                serviceName: 'Technical SEO',
                serviceDescription: 'Performance and indexing',
                priceInCents: 200000,
                quantity: 1,
            },
        ],
        createdAt: new Date('2024-02-15'),
        updatedAt: new Date('2024-02-20'),
    },
    {
        id: 'd3f6b1',
        title: 'Content creation',
        client: 'Content Creators',
        status: 'draft',
        value: 250000,
        services: [
            {
                id: 'd3f1231236b1',
                serviceName: 'Blog articles',
                serviceDescription: 'SEO-optimized content',
                priceInCents: 50000,
                quantity: 5,
            },
        ],
        createdAt: new Date('2025-04-15'),
        updatedAt: new Date('2025-06-20'),
    },
    {
        id: 'e8c421',
        title: 'Social media management',
        client: 'Social Experts',
        status: 'declined',
        value: 180000,
        services: [
            {
                id: 'e8c232421',
                serviceName: 'Monthly planning',
                serviceDescription: 'Editorial calendar',
                priceInCents: 80000,
                quantity: 1,
            },
            {
                id: 'e8cfd421',
                serviceName: 'Post creation',
                serviceDescription: 'Design + copywriting',
                priceInCents: 25000,
                quantity: 4,
            },
        ],
        createdAt: new Date('2026-01-05'),
        updatedAt: new Date('2024-01-06'),
    },
    {
        id: 'f2a9d1',
        title: 'App maintenance and support',
        client: 'AppCare Solutions',
        status: 'approved',
        value: 220000,
        services: [
            {
                id: 'f2a9d1-1',
                serviceName: 'Bug fixes and improvements',
                serviceDescription: 'Ongoing adjustments and small enhancements',
                priceInCents: 120000,
                quantity: 1,
            },
            {
                id: 'f2a9d1-2',
                serviceName: 'Technical support',
                serviceDescription: 'Monthly support and monitoring',
                priceInCents: 100000,
                quantity: 1,
            },
        ],
        createdAt: new Date('2024-03-10'),
        updatedAt: new Date('2024-03-25'),
    },
    {
        id: 'g5c7e4',
        title: 'External systems integration',
        client: 'Enterprise Connect',
        status: 'sent',
        value: 480000,
        services: [
            {
                id: 'g5c7e4-1',
                serviceName: 'ERP integration',
                serviceDescription: 'Data and process synchronization',
                priceInCents: 300000,
                quantity: 1,
            },
            {
                id: 'g5c7e4-2',
                serviceName: 'Payment gateway integration',
                serviceDescription: 'Online and recurring payments',
                priceInCents: 180000,
                quantity: 1,
            },
        ],
        createdAt: new Date('2024-04-05'),
        updatedAt: new Date('2024-04-18'),
    },
]

