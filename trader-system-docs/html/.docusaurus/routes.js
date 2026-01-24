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
    component: ComponentCreator('/', '7ad'),
    routes: [
      {
        path: '/',
        component: ComponentCreator('/', '9f1'),
        routes: [
          {
            path: '/',
            component: ComponentCreator('/', 'e06'),
            routes: [
              {
                path: '/flows/account-management-flow',
                component: ComponentCreator('/flows/account-management-flow', '7e7'),
                exact: true,
                sidebar: "docs"
              },
              {
                path: '/flows/position-viewing-flow',
                component: ComponentCreator('/flows/position-viewing-flow', '14d'),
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
                path: '/nodes/web-front-end',
                component: ComponentCreator('/nodes/web-front-end', 'c62'),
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
                path: '/relationships/account-service-to-people-service',
                component: ComponentCreator('/relationships/account-service-to-people-service', '027'),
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
                path: '/relationships/ingress-to-web-front-end',
                component: ComponentCreator('/relationships/ingress-to-web-front-end', 'c8e'),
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
                path: '/relationships/web-front-end-to-account-service',
                component: ComponentCreator('/relationships/web-front-end-to-account-service', '189'),
                exact: true,
                sidebar: "docs"
              },
              {
                path: '/relationships/web-front-end-to-people-service',
                component: ComponentCreator('/relationships/web-front-end-to-people-service', 'f12'),
                exact: true,
                sidebar: "docs"
              },
              {
                path: '/relationships/web-front-end-to-position-service',
                component: ComponentCreator('/relationships/web-front-end-to-position-service', '4a5'),
                exact: true,
                sidebar: "docs"
              },
              {
                path: '/relationships/web-front-end-to-reference-data',
                component: ComponentCreator('/relationships/web-front-end-to-reference-data', 'ad0'),
                exact: true,
                sidebar: "docs"
              },
              {
                path: '/relationships/web-front-end-to-trade-feed',
                component: ComponentCreator('/relationships/web-front-end-to-trade-feed', '8fe'),
                exact: true,
                sidebar: "docs"
              },
              {
                path: '/relationships/web-front-end-to-trade-service',
                component: ComponentCreator('/relationships/web-front-end-to-trade-service', '064'),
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
