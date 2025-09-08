import { Route } from '@angular/router';
import { RemoteEntry } from './entry';
import { ProductListComponent } from '../../services/productList';

export const remoteRoutes: Route[] = [
  {
    path: '',
    component: ProductListComponent,
  },
];
