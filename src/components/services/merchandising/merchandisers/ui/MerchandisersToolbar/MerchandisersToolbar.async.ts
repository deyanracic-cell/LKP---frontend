import { lazy } from 'react';

const MerchandisersToolbarAsync = lazy(() => import('./MerchandisersToolbar'));

export { MerchandisersToolbarAsync as MerchandisersToolbar };
