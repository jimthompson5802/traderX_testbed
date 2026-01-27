module.exports = {
    docs: [
        {
            type: 'doc',
            id: 'index',
            label: 'Home',
        },
        {
            type: 'category',
            label: 'Nodes',
            items: [
                'nodes/account-service',
                'nodes/position-service',
                'nodes/trade-service',
                'nodes/people-service',
                'nodes/reference-data',
                'nodes/trade-feed',
                'nodes/trade-processor',
                'nodes/database',
                'nodes/web-frontend-angular',
                'nodes/web-frontend-react',
                'nodes/ingress',
                'nodes/trader-users',
                'nodes/market-data-provider'
            ],
        },
        {
            type: 'category',
            label: 'Relationships',
            items: [
                'relationships/trader-users-to-angular',
                'relationships/trader-users-to-react',
                'relationships/angular-to-ingress',
                'relationships/react-to-ingress',
                'relationships/ingress-to-account-service',
                'relationships/ingress-to-position-service',
                'relationships/ingress-to-trade-service',
                'relationships/ingress-to-people-service',
                'relationships/ingress-to-reference-data',
                'relationships/ingress-to-trade-feed',
                'relationships/trade-service-to-account-service',
                'relationships/trade-service-to-people-service',
                'relationships/trade-service-to-reference-data',
                'relationships/trade-service-to-trade-feed',
                'relationships/trade-service-to-database',
                'relationships/account-service-to-database',
                'relationships/position-service-to-database',
                'relationships/trade-processor-to-trade-feed',
                'relationships/trade-processor-to-database',
                'relationships/market-data-to-trade-feed'
            ],
        },
        {
            type: 'category',
            label: 'Flows',
            items: [
                'flows/trade-execution-flow',
                'flows/position-query-flow',
                'flows/realtime-trade-updates-flow',
                'flows/account-management-flow',
                'flows/external-market-data-flow'
            ],
        },
    ],
};

