/**
 * Copyright 2018 Google Inc. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *     http://www.apache.org/licenses/LICENSE-2.0
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

// If the loader is already loaded, just stop.
if (!self.define) {
  let registry = {};

  // Used for `eval` and `importScripts` where we can't get script URL by other means.
  // In both cases, it's safe to use a global var because those functions are synchronous.
  let nextDefineUri;

  const singleRequire = (uri, parentUri) => {
    uri = new URL(uri + ".js", parentUri).href;
    return registry[uri] || (
      
        new Promise(resolve => {
          if ("document" in self) {
            const script = document.createElement("script");
            script.src = uri;
            script.onload = resolve;
            document.head.appendChild(script);
          } else {
            nextDefineUri = uri;
            importScripts(uri);
            resolve();
          }
        })
      
      .then(() => {
        let promise = registry[uri];
        if (!promise) {
          throw new Error(`Module ${uri} didn’t register its module`);
        }
        return promise;
      })
    );
  };

  self.define = (depsNames, factory) => {
    const uri = nextDefineUri || ("document" in self ? document.currentScript.src : "") || location.href;
    if (registry[uri]) {
      // Module is already loading or loaded.
      return;
    }
    let exports = {};
    const require = depUri => singleRequire(depUri, uri);
    const specialDeps = {
      module: { uri },
      exports,
      require
    };
    registry[uri] = Promise.all(depsNames.map(
      depName => specialDeps[depName] || require(depName)
    )).then(deps => {
      factory(...deps);
      return exports;
    });
  };
}
define(['./workbox-bcb628bb'], (function (workbox) { 'use strict';

  workbox.setCacheNameDetails({
    prefix: "agg-goose-v2"
  });
  self.skipWaiting();
  workbox.clientsClaim();
  /**
   * The precacheAndRoute() method efficiently caches and responds to
   * requests for URLs in the manifest.
   * See https://goo.gl/S9QRab
   */
  workbox.precacheAndRoute([{
    "url": "pwa-maskable-512x512.png",
    "revision": "6321017a0183692a6f467f0edc2ea277"
  }, {
    "url": "pwa-512x512.png",
    "revision": "95cd7ed304fd98a7e11bd83a342a913c"
  }, {
    "url": "pwa-192x192.png",
    "revision": "1542b28f53d8fdf8cb730e75ef28819c"
  }, {
    "url": "index.html",
    "revision": "4d46da1e5a4cbfe66a3fadedbc25ab30"
  }, {
    "url": "icon.svg",
    "revision": "cc84c8370ee96e5f0331550331cc082f"
  }, {
    "url": "apple-touch-icon.png",
    "revision": "1445d1f354ae16fe6a7008889fe42f8e"
  }, {
    "url": "assets/workbox-window.prod.es5-Bd17z0YL.js",
    "revision": null
  }, {
    "url": "assets/index-Du2FDyZs.js",
    "revision": null
  }, {
    "url": "assets/index-C3HxcTqZ.css",
    "revision": null
  }, {
    "url": "assets/alexander_goose_icon_1797505861333-BI5NqNKR.jpg",
    "revision": null
  }, {
    "url": "apple-touch-icon.png",
    "revision": "1445d1f354ae16fe6a7008889fe42f8e"
  }, {
    "url": "icon.svg",
    "revision": "cc84c8370ee96e5f0331550331cc082f"
  }, {
    "url": "pwa-192x192.png",
    "revision": "1542b28f53d8fdf8cb730e75ef28819c"
  }, {
    "url": "pwa-512x512.png",
    "revision": "95cd7ed304fd98a7e11bd83a342a913c"
  }, {
    "url": "pwa-maskable-512x512.png",
    "revision": "6321017a0183692a6f467f0edc2ea277"
  }, {
    "url": "manifest.webmanifest",
    "revision": "a68accd928847497c4714290909abc21"
  }], {});
  workbox.cleanupOutdatedCaches();
  workbox.registerRoute(new workbox.NavigationRoute(workbox.createHandlerBoundToURL("index.html")));
  workbox.registerRoute(/^https:\/\/fonts\.googleapis\.com\/.*/i, new workbox.CacheFirst({
    "cacheName": "agg-goose-v2-google-fonts",
    plugins: [new workbox.ExpirationPlugin({
      maxEntries: 10,
      maxAgeSeconds: 31536000
    }), new workbox.CacheableResponsePlugin({
      statuses: [0, 200]
    })]
  }), 'GET');
  workbox.registerRoute(/^https:\/\/fonts\.gstatic\.com\/.*/i, new workbox.CacheFirst({
    "cacheName": "agg-goose-v2-gstatic-fonts",
    plugins: [new workbox.ExpirationPlugin({
      maxEntries: 10,
      maxAgeSeconds: 31536000
    }), new workbox.CacheableResponsePlugin({
      statuses: [0, 200]
    })]
  }), 'GET');

}));
