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
                'nodes/database',
                'nodes/account-service',
                'nodes/position-service',
                'nodes/trade-service',
                'nodes/trade-processor',
                'nodes/people-service',
                'nodes/reference-data',
                'nodes/trade-feed',
                'nodes/web-front-end',
                'nodes/ingress'
            ],
        },
        {
            type: 'category',
            label: 'Relationships',
            items: [
                'relationships/account-service-to-database',
                'relationships/account-service-to-people-service',
                'relationships/position-service-to-database',
                'relationships/trade-service-to-database',
                'relationships/trade-service-to-people-service',
                'relationships/trade-service-to-account-service',
                'relationships/trade-service-to-reference-data',
                'relationships/trade-service-to-trade-feed',
                'relationships/trade-processor-to-database',
                'relationships/trade-processor-to-trade-feed',
                'relationships/web-front-end-to-account-service',
                'relationships/web-front-end-to-position-service',
                'relationships/web-front-end-to-trade-service',
                'relationships/web-front-end-to-people-service',
                'relationships/web-front-end-to-reference-data',
                'relationships/web-front-end-to-trade-feed',
                'relationships/ingress-to-web-front-end',
                'relationships/ingress-to-account-service',
                'relationships/ingress-to-position-service',
                'relationships/ingress-to-trade-service',
                'relationships/ingress-to-people-service',
                'relationships/ingress-to-reference-data',
                'relationships/ingress-to-trade-feed'
            ],
        },
        {
            type: 'category',
            label: 'Flows',
            items: [
                'flows/trade-execution-flow',
                'flows/account-management-flow',
                'flows/position-viewing-flow'
            ],
        },
    ],
};

