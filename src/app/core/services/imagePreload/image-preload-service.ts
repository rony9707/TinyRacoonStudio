import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ImagePreloadService {
  preloadImages(urls: string[]): Promise<void> {
    return Promise.all(
      urls.map(
        (url) =>
          new Promise<void>((resolve, reject) => {
            const img = new Image();
            img.onload = () => resolve();
            img.onerror = () => reject(`Failed to load ${url}`);
            img.src = url;
          }),
      ),
    ).then(() => void 0);
  }
}
