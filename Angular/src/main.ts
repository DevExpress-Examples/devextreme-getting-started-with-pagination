import { bootstrapApplication } from '@angular/platform-browser';
import { provideHttpClient, withXhr } from '@angular/common/http';
import config from 'devextreme/core/config';
import { AppComponent } from './app/app.component';
import { licenseKey } from './devextreme-license';

config({ licenseKey });

bootstrapApplication(AppComponent, {
  providers: [provideHttpClient(withXhr())],
}).catch((err) => console.error(err));
