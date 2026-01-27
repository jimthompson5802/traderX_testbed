import React from 'react';
import ComponentCreator from '@docusaurus/ComponentCreator';

export default [
  {
    path: '/__docusaurus/debug',
    component: ComponentCreator('/__docusaurus/debug', '5ff'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/config',
    component: ComponentCreator('/__docusaurus/debug/config', '5ba'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/content',
    component: ComponentCreator('/__docusaurus/debug/content', 'a2b'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/globalData',
    component: ComponentCreator('/__docusaurus/debug/globalData', 'c3c'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/metadata',
    component: ComponentCreator('/__docusaurus/debug/metadata', '156'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/registry',
    component: ComponentCreator('/__docusaurus/debug/registry', '88c'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/routes',
    component: ComponentCreator('/__docusaurus/debug/routes', '000'),
    exact: true
  },
  {
    path: '/search',
    component: ComponentCreator('/search', '044'),
    exact: true
  },
  {
    path: '/',
    component: ComponentCreator('/', '4ee'),
    routes: [
      {
        path: '/',
        component: ComponentCreator('/', '6d5'),
        routes: [
          {
            path: '/',
            component: ComponentCreator('/', 'eab'),
            routes: [
              {
                path: '/flows/account-management-flow',
                component: ComponentCreator('/flows/account-management-flow', '7e7'),
                exact: true,
                sidebar: "docs"
              },
              {
                path: '/flows/external-market-data-flow',
                component: ComponentCreator('/flows/external-market-data-flow', '157'),
                exact: true,
                sidebar: "docs"
              },
              {
                path: '/flows/position-query-flow',
                component: ComponentCreator('/flows/position-query-flow', 'de3'),
                exact: true,
                sidebar: "docs"
              },
              {
                path: '/flows/realtime-trade-updates-flow',
                component: ComponentCreator('/flows/realtime-trade-updates-flow', '3c7'),
                exact: true,
                sidebar: "docs"
              },
              {
                path: '/flows/trade-execution-flow',
                component: ComponentCreator('/flows/trade-execution-flow', '4ad'),
                exact: true,
                sidebar: "docs"
              },
              {
                path: '/nodes/account-service',
                component: ComponentCreator('/nodes/account-service', 'c25'),
                exact: true,
                sidebar: "docs"
              },
              {
                path: '/nodes/database',
                component: ComponentCreator('/nodes/database', 'aed'),
                exact: true,
                sidebar: "docs"
              },
              {
                path: '/nodes/ingress',
                component: ComponentCreator('/nodes/ingress', '5e4'),
                exact: true,
                sidebar: "docs"
              },
              {
                path: '/nodes/market-data-provider',
                component: ComponentCreator('/nodes/market-data-provider', '9a7'),
                exact: true,
                sidebar: "docs"
              },
              {
                path: '/nodes/people-service',
                component: ComponentCreator('/nodes/people-service', '949'),
                exact: true,
                sidebar: "docs"
              },
              {
                path: '/nodes/position-service',
                component: ComponentCreator('/nodes/position-service', 'a44'),
                exact: true,
                sidebar: "docs"
              },
              {
                path: '/nodes/reference-data',
                component: ComponentCreator('/nodes/reference-data', 'c30'),
                exact: true,
                sidebar: "docs"
              },
              {
                path: '/nodes/trade-feed',
                component: ComponentCreator('/nodes/trade-feed', '1db'),
                exact: true,
                sidebar: "docs"
              },
              {
                path: '/nodes/trade-processor',
                component: ComponentCreator('/nodes/trade-processor', 'dde'),
                exact: true,
                sidebar: "docs"
              },
              {
                path: '/nodes/trade-service',
                component: ComponentCreator('/nodes/trade-service', 'e57'),
                exact: true,
                sidebar: "docs"
              },
              {
                path: '/nodes/trader-users',
                component: ComponentCreator('/nodes/trader-users', 'eaf'),
                exact: true,
                sidebar: "docs"
              },
              {
                path: '/nodes/web-frontend-angular',
                component: ComponentCreator('/nodes/web-frontend-angular', '4c5'),
                exact: true,
                sidebar: "docs"
              },
              {
                path: '/nodes/web-frontend-react',
                component: ComponentCreator('/nodes/web-frontend-react', 'f21'),
                exact: true,
                sidebar: "docs"
              },
              {
                path: '/relationships/account-service-to-database',
                component: ComponentCreator('/relationships/account-service-to-database', 'c35'),
                exact: true,
                sidebar: "docs"
              },
              {
                path: '/relationships/angular-to-ingress',
                component: ComponentCreator('/relationships/angular-to-ingress', '6fd'),
                exact: true,
                sidebar: "docs"
              },
              {
                path: '/relationships/ingress-to-account-service',
                component: ComponentCreator('/relationships/ingress-to-account-service', 'b69'),
                exact: true,
                sidebar: "docs"
              },
              {
                path: '/relationships/ingress-to-people-service',
                component: ComponentCreator('/relationships/ingress-to-people-service', '49a'),
                exact: true,
                sidebar: "docs"
              },
              {
                path: '/relationships/ingress-to-position-service',
                component: ComponentCreator('/relationships/ingress-to-position-service', '155'),
                exact: true,
                sidebar: "docs"
              },
              {
                path: '/relationships/ingress-to-reference-data',
                component: ComponentCreator('/relationships/ingress-to-reference-data', 'ba9'),
                exact: true,
                sidebar: "docs"
              },
              {
                path: '/relationships/ingress-to-trade-feed',
                component: ComponentCreator('/relationships/ingress-to-trade-feed', 'ed1'),
                exact: true,
                sidebar: "docs"
              },
              {
                path: '/relationships/ingress-to-trade-service',
                component: ComponentCreator('/relationships/ingress-to-trade-service', '3f5'),
                exact: true,
                sidebar: "docs"
              },
              {
                path: '/relationships/market-data-to-trade-feed',
                component: ComponentCreator('/relationships/market-data-to-trade-feed', '159'),
                exact: true,
                sidebar: "docs"
              },
              {
                path: '/relationships/position-service-to-database',
                component: ComponentCreator('/relationships/position-service-to-database', '64f'),
                exact: true,
                sidebar: "docs"
              },
              {
                path: '/relationships/react-to-ingress',
                component: ComponentCreator('/relationships/react-to-ingress', 'd84'),
                exact: true,
                sidebar: "docs"
              },
              {
                path: '/relationships/trade-processor-to-database',
                component: ComponentCreator('/relationships/trade-processor-to-database', '76d'),
                exact: true,
                sidebar: "docs"
              },
              {
                path: '/relationships/trade-processor-to-trade-feed',
                component: ComponentCreator('/relationships/trade-processor-to-trade-feed', '1d9'),
                exact: true,
                sidebar: "docs"
              },
              {
                path: '/relationships/trade-service-to-account-service',
                component: ComponentCreator('/relationships/trade-service-to-account-service', '409'),
                exact: true,
                sidebar: "docs"
              },
              {
                path: '/relationships/trade-service-to-database',
                component: ComponentCreator('/relationships/trade-service-to-database', 'eef'),
                exact: true,
                sidebar: "docs"
              },
              {
                path: '/relationships/trade-service-to-people-service',
                component: ComponentCreator('/relationships/trade-service-to-people-service', 'ef8'),
                exact: true,
                sidebar: "docs"
              },
              {
                path: '/relationships/trade-service-to-reference-data',
                component: ComponentCreator('/relationships/trade-service-to-reference-data', 'f81'),
                exact: true,
                sidebar: "docs"
              },
              {
                path: '/relationships/trade-service-to-trade-feed',
                component: ComponentCreator('/relationships/trade-service-to-trade-feed', '9de'),
                exact: true,
                sidebar: "docs"
              },
              {
                path: '/relationships/trader-users-to-angular',
                component: ComponentCreator('/relationships/trader-users-to-angular', 'daf'),
                exact: true,
                sidebar: "docs"
              },
              {
                path: '/relationships/trader-users-to-react',
                component: ComponentCreator('/relationships/trader-users-to-react', 'e9f'),
                exact: true,
                sidebar: "docs"
              },
              {
                path: '/',
                component: ComponentCreator('/', 'bea'),
                exact: true,
                sidebar: "docs"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    path: '*',
    component: ComponentCreator('*'),
  },
];
