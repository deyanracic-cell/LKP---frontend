import { lazy } from 'react';

const MerchandisersContentAsync = lazy(() => import('./MerchandisersContent'));

export { MerchandisersContentAsync as MerchandisersContent };
