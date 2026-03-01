import {
  APP_INITIALIZER,
  ApplicationConfig,
  inject,
  provideAppInitializer,
  provideBrowserGlobalErrorListeners,
  provideZoneChangeDetection,
} from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { ImagePreloadService } from './core/services/imagePreload/image-preload-service';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideAppInitializer(() => {
      const imageService = inject(ImagePreloadService);
      return imageService.preloadImages([
        '/img/main_image.webp',
        '/img/main_image1.png',
        '/img/Raise_Animals.png',
        '/img/Farm_and_cultivate.png',
        '/img/Build_and_expand.png'
      ]);
    }),
  ],
};
