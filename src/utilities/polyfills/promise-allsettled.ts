/**
 * This file provides a polyfill for Promise.allSettled, which is not available in older environments.
 * For example, demo-apps/angular7 uses Angular 7, which targets ES2015 and does not include Promise.allSettled.
 * By including this polyfill, code that relies on Promise.allSettled will work in Angular 7 and other legacy apps.
 */

export {};

declare global {
  interface PromiseConstructor {
    allSettled<T>(
      promises: Iterable<T | Promise<T>>,
    ): Promise<Array<{ status: 'fulfilled'; value: T } | { status: 'rejected'; reason: any }>>;
  }
}

export function definePromiseAllSettledPolyfill() {
  if (!Promise.allSettled) {
    Promise.allSettled = function <T>(
      promises: Iterable<T | Promise<T>>,
    ): Promise<Array<{ status: 'fulfilled'; value: T } | { status: 'rejected'; reason: any }>> {
      return Promise.all(
        Array.from(promises).map((promise) =>
          Promise.resolve(promise)
            .then((value) => ({ status: 'fulfilled' as const, value }))
            .catch((reason) => ({ status: 'rejected' as const, reason })),
        ),
      );
    };
  }
}
definePromiseAllSettledPolyfill();
