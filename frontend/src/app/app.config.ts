import { ApplicationConfig, LOCALE_ID, provideBrowserGlobalErrorListeners, provideAppInitializer, inject } from '@angular/core';
import { registerLocaleData } from '@angular/common';
import localeAr from '@angular/common/locales/ar';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { demoInterceptor } from './demo';
import { routes } from './app.routes';
import { Api } from './api';

registerLocaleData(localeAr);

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideHttpClient(withInterceptors([demoInterceptor])),
    provideRouter(routes),
    { provide: LOCALE_ID, useValue: 'ar' },
    provideAppInitializer(() => inject(Api).restore()),
  ],
};
