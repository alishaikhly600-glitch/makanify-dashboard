'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"assets/AssetManifest.bin": "c89ad93721beae411fc7d479af6646d9",
"assets/AssetManifest.bin.json": "e19f87c731c9da8615b74cd66289076b",
"assets/AssetManifest.json": "d1df05ea255ac0a2d26d3fc4158f631d",
"assets/assets/fonts/Inter-Bold.ttf": "c59d7314123c3b770bfbbd994215805c",
"assets/assets/fonts/Inter-Medium.ttf": "eb0312411b133c48049ac630ab7f1fec",
"assets/assets/fonts/Inter-Regular.ttf": "a32ace5dba8400232b84bc017dcc38ef",
"assets/assets/fonts/Inter-SemiBold.ttf": "84cf795ee940a39423fbee3dad4017c1",
"assets/assets/fonts/PlusJakartaSans-Bold.ttf": "d19e33cac5f652d4ecbdf73b2c1885d6",
"assets/assets/fonts/PlusJakartaSans-ExtraBold.ttf": "7ad9017c50085212ca0c3559243d90e4",
"assets/assets/images/branding/makaanify_logo.png": "9e8ab5c833302e5113f5d3df52198e30",
"assets/assets/images/branding/makaanify_mark.png": "d86e3cdb053fd38b1379f9714d1e7b2d",
"assets/assets/images/properties/farm-aerial-canal.jpg": "c356a857eb588fc567beb99cc4be1b18",
"assets/assets/images/properties/farm-cotton-rows.jpg": "98370159eb165f70894a187f32dec908",
"assets/assets/images/properties/farm-dirt-road.jpg": "072b6c9a38efacc55b9be92e8f70ac33",
"assets/assets/images/properties/farm-green-aerial.jpg": "438bc30f681ff533105c501e47eb62a9",
"assets/assets/images/properties/farm-green-village.jpg": "11c322af444f7c47fe46a2785157f11e",
"assets/assets/images/properties/farm-plowed-field.jpg": "26956e7ea95b6d2033b1512933642f77",
"assets/assets/images/properties/farm-valley-fields.jpg": "632a0a06840cde363c27b85e249ca099",
"assets/assets/images/properties/flat-aerial-complex.jpg": "d3f42d0a756f5e398166faa4b948d963",
"assets/assets/images/properties/flat-city-tower.jpg": "df6b3237ea05f1a8c8eff6e69efd3091",
"assets/assets/images/properties/flat-karachi-balconies.jpg": "f9d1afdf5f33b480e4e2fb25fb95177d",
"assets/assets/images/properties/flat-street-karachi.jpg": "45f5eb0c21d211f1637aa12ccc9465a9",
"assets/assets/images/properties/flat-white-tower.jpg": "2743a92e820ec3d0c20eed0d43d3f532",
"assets/assets/images/properties/gate-grand-entrance.jpg": "79e8c3dfdd9e24bcb10143e62abf9506",
"assets/assets/images/properties/house-brick-white-villa.jpg": "97167ff13722811b4116f5e178b3b372",
"assets/assets/images/properties/house-islamabad-white.jpg": "adbe676e50213c2deb2e0e7e81f73c34",
"assets/assets/images/properties/house-lahore-glass-wood.jpg": "572494abd7b4f2b864d6b978c9322d31",
"assets/assets/images/properties/house-luxury-night.jpg": "a8d6fe3faec06ba1e293902fefc6e40a",
"assets/assets/images/properties/house-minimal-white.jpg": "49019a6fdf5f65f2cc29eadf251aaae5",
"assets/assets/images/properties/house-modern-lawn.jpg": "b781b1a29361f392a4320083d9eb1847",
"assets/assets/images/properties/house-modern-wood-front.jpg": "ac9b3caa0907760c04b083f6d5ecb34d",
"assets/assets/images/properties/house-sunset-gate.jpg": "b98c6bcb9dcc7e76eb9f934013893b30",
"assets/assets/images/properties/house-white-garden-gate.jpg": "57d51886205b29b57fc6315ab26f94e7",
"assets/assets/images/properties/house-white-lawn.jpg": "34bdeba39dbb5d147fb7cbcad0ef17c0",
"assets/assets/images/properties/house-wooden-gate-garden.jpg": "ced54f6d5a9eade04e3783384cd3eade",
"assets/assets/images/properties/interior-dining-emaar.jpg": "1b7eee79895d5caa7e92463bcff20858",
"assets/assets/images/properties/interior-dining-lahore.jpg": "73fe59b912806821894238bda2cbcce1",
"assets/assets/images/properties/interior-drawing-lahore.jpg": "9bf68d73cd3ac284d6c94ad2403711fc",
"assets/assets/images/properties/interior-kitchen-karachi.jpg": "d3175eaf757276aebcdbabf7783f486f",
"assets/assets/images/properties/interior-living-chandelier.jpg": "a43805b0ec73213ba7a139829306aa14",
"assets/assets/images/properties/interior-lounge-punjab.jpg": "7f1e1243b49484494e471549036c284c",
"assets/assets/images/properties/interior-marble-hall.jpg": "19fda0c8c1b8af38d90af53eda563c84",
"assets/assets/images/properties/interior-mirror-lounge.jpg": "38fd62eb4feb5c05e2551d2c0884b9f5",
"assets/assets/images/properties/interior-studio-kitchen.jpg": "a5181c6d379867af5b7741d2da7c1a32",
"assets/assets/images/properties/interior-table-lahore.jpg": "40ee1494dc67661ad6700d031824854a",
"assets/assets/images/properties/office-blue-glass-tower.jpg": "a8a94eafa561c6dff3d95a3ffca3c0e0",
"assets/assets/images/properties/office-cubicles.jpg": "05b1b5122a316b97bd136a9f48208042",
"assets/assets/images/properties/office-glass-desks.jpg": "eefd0c7a159f07c12d81645763b6fc4d",
"assets/assets/images/properties/office-modern-block.jpg": "52da784f44340abdfbbf5f1d3682254c",
"assets/assets/images/properties/office-open-workspace.jpg": "9255baee8d7f08fb3e3364e7a7ea2fec",
"assets/assets/images/properties/plot-field-apartments.jpg": "e4030152b5ea09f19351888871a31c32",
"assets/assets/images/properties/plot-grey-structure.jpg": "db6fbbf2fb8e4392a8d7a168416a8c02",
"assets/assets/images/properties/plot-near-apartments.jpg": "e5558f13384ff6595dafabd8ce9f9073",
"assets/assets/images/properties/plot-nursery-lane.jpg": "b57458d77c99fe606014225ce087725a",
"assets/assets/images/properties/plot-open-green.jpg": "f4a258444360db8f9b585b7f515a446a",
"assets/assets/images/properties/plot-open-land.jpg": "40542bb858c07d7bca9772d19e9a1ac7",
"assets/assets/images/properties/plot-palms-grass.jpg": "2aababcc3891728a2d239a314d7b0ceb",
"assets/assets/images/properties/plot-soil-trees.jpg": "c3dbf4165a457b8b6db494fc8105a45b",
"assets/assets/images/properties/shop-cafe-karachi.jpg": "460019a188ed189afc02de281c27c15c",
"assets/assets/images/properties/shop-cafe-red-sofa.jpg": "d15c37a64b9ddae2acd245788c8aafdf",
"assets/assets/images/properties/shop-corner-arcade.jpg": "ea0b33c7b620a7f0be260fa605a54406",
"assets/assets/images/properties/shop-corner-building.jpg": "2efdc514263942af29bcfa2d8055761c",
"assets/assets/images/properties/shop-market-front.jpg": "6511b4d4530454d9644a53a9929beecc",
"assets/assets/images/properties/shop-restaurant-heatbox.jpg": "51d8534813283124444d7d60fdbb911d",
"assets/assets/images/properties/shop-restaurant-islamabad.jpg": "e1a09f5eecdcefbeb0d6504a4cdba0e4",
"assets/assets/images/properties/shop-street-karachi.jpg": "e98975cb1963f6f93e8883e8324f198f",
"assets/assets/images/properties/street-islamabad-dusk.jpg": "a96ece607d8a3eb41fd90fbf22fe64d1",
"assets/assets/images/properties/street-karachi-palms.jpg": "8ee8a8dc7f4f0324fb1bcdbe14ecfb39",
"assets/assets/images/properties/view-islamabad-green.jpg": "e6fcd85b87de3116ca553c8fe7fb5a5c",
"assets/assets/images/properties/warehouse-blue-roof.jpg": "426b7c19f54a9d013455f871492661fb",
"assets/assets/images/properties/warehouse-dawn.jpg": "e51d2799a905bfc0a4f2adb1205d2a7e",
"assets/assets/images/properties/warehouse-plant.jpg": "b4db420984ef301389c94ccdc5e69c4c",
"assets/assets/images/properties/warehouse-shelves.jpg": "ab91c5b6f2c08f117ef027f8ae8604c8",
"assets/assets/images/properties/warehouse-steel-frame.jpg": "75d3ff5af566a2a711f5784bcf575fb0",
"assets/assets/videos/3933450769-preview.mp4": "7349c2e07df4c0a2865522307edb5936",
"assets/FontManifest.json": "dc3d03800ccca4601324923c0b1d6d57",
"assets/fonts/MaterialIcons-Regular.otf": "b61c35f62a4a370fe67e1368d0110158",
"assets/NOTICES": "3278a82aa41d65431e5f49c783f88da1",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "33b7d9392238c04c131b6ce224e13711",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"canvaskit/canvaskit.js": "728b2d477d9b8c14593d4f9b82b484f3",
"canvaskit/canvaskit.js.symbols": "bdcd3835edf8586b6d6edfce8749fb77",
"canvaskit/canvaskit.wasm": "7a3f4ae7d65fc1de6a6e7ddd3224bc93",
"canvaskit/chromium/canvaskit.js": "8191e843020c832c9cf8852a4b909d4c",
"canvaskit/chromium/canvaskit.js.symbols": "b61b5f4673c9698029fa0a746a9ad581",
"canvaskit/chromium/canvaskit.wasm": "f504de372e31c8031018a9ec0a9ef5f0",
"canvaskit/skwasm.js": "ea559890a088fe28b4ddf70e17e60052",
"canvaskit/skwasm.js.symbols": "e72c79950c8a8483d826a7f0560573a1",
"canvaskit/skwasm.wasm": "39dd80367a4e71582d234948adc521c0",
"favicon.png": "1f6d8e097af26ff7021d54e77fca229f",
"flutter.js": "83d881c1dbb6d6bcd6b42e274605b69c",
"flutter_bootstrap.js": "d9190e2967949ab8216719ab2d4e75c3",
"icons/Icon-192.png": "6bd54b615d3d185c3e2029d5d1282b1f",
"icons/Icon-512.png": "9a981a4d5bd155578459fd0ea6d65520",
"icons/Icon-maskable-192.png": "760a58acee8b73a8f4b8a1366cdb83be",
"icons/Icon-maskable-512.png": "9720db310d0b4fa2adb52d671f624a3e",
"index.html": "8ebdae8c20964bd83825484a30556dbb",
"/": "8ebdae8c20964bd83825484a30556dbb",
"main.dart.js": "bc0070b93665b6f1b726f325b42f86e7",
"manifest.json": "5738334852b011d75cabb607a6d4e812",
"version.json": "547da3005b28cb94ebdabeaa5ed80192"};
// The application shell files that are downloaded before a service worker can
// start.
const CORE = ["main.dart.js",
"index.html",
"flutter_bootstrap.js",
"assets/AssetManifest.bin.json",
"assets/FontManifest.json"];

// During install, the TEMP cache is populated with the application shell files.
self.addEventListener("install", (event) => {
  self.skipWaiting();
  return event.waitUntil(
    caches.open(TEMP).then((cache) => {
      return cache.addAll(
        CORE.map((value) => new Request(value, {'cache': 'reload'})));
    })
  );
});
// During activate, the cache is populated with the temp files downloaded in
// install. If this service worker is upgrading from one with a saved
// MANIFEST, then use this to retain unchanged resource files.
self.addEventListener("activate", function(event) {
  return event.waitUntil(async function() {
    try {
      var contentCache = await caches.open(CACHE_NAME);
      var tempCache = await caches.open(TEMP);
      var manifestCache = await caches.open(MANIFEST);
      var manifest = await manifestCache.match('manifest');
      // When there is no prior manifest, clear the entire cache.
      if (!manifest) {
        await caches.delete(CACHE_NAME);
        contentCache = await caches.open(CACHE_NAME);
        for (var request of await tempCache.keys()) {
          var response = await tempCache.match(request);
          await contentCache.put(request, response);
        }
        await caches.delete(TEMP);
        // Save the manifest to make future upgrades efficient.
        await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
        // Claim client to enable caching on first launch
        self.clients.claim();
        return;
      }
      var oldManifest = await manifest.json();
      var origin = self.location.origin;
      for (var request of await contentCache.keys()) {
        var key = request.url.substring(origin.length + 1);
        if (key == "") {
          key = "/";
        }
        // If a resource from the old manifest is not in the new cache, or if
        // the MD5 sum has changed, delete it. Otherwise the resource is left
        // in the cache and can be reused by the new service worker.
        if (!RESOURCES[key] || RESOURCES[key] != oldManifest[key]) {
          await contentCache.delete(request);
        }
      }
      // Populate the cache with the app shell TEMP files, potentially overwriting
      // cache files preserved above.
      for (var request of await tempCache.keys()) {
        var response = await tempCache.match(request);
        await contentCache.put(request, response);
      }
      await caches.delete(TEMP);
      // Save the manifest to make future upgrades efficient.
      await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
      // Claim client to enable caching on first launch
      self.clients.claim();
      return;
    } catch (err) {
      // On an unhandled exception the state of the cache cannot be guaranteed.
      console.error('Failed to upgrade service worker: ' + err);
      await caches.delete(CACHE_NAME);
      await caches.delete(TEMP);
      await caches.delete(MANIFEST);
    }
  }());
});
// The fetch handler redirects requests for RESOURCE files to the service
// worker cache.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== 'GET') {
    return;
  }
  var origin = self.location.origin;
  var key = event.request.url.substring(origin.length + 1);
  // Redirect URLs to the index.html
  if (key.indexOf('?v=') != -1) {
    key = key.split('?v=')[0];
  }
  if (event.request.url == origin || event.request.url.startsWith(origin + '/#') || key == '') {
    key = '/';
  }
  // If the URL is not the RESOURCE list then return to signal that the
  // browser should take over.
  if (!RESOURCES[key]) {
    return;
  }
  // If the URL is the index.html, perform an online-first request.
  if (key == '/') {
    return onlineFirst(event);
  }
  event.respondWith(caches.open(CACHE_NAME)
    .then((cache) =>  {
      return cache.match(event.request).then((response) => {
        // Either respond with the cached resource, or perform a fetch and
        // lazily populate the cache only if the resource was successfully fetched.
        return response || fetch(event.request).then((response) => {
          if (response && Boolean(response.ok)) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      })
    })
  );
});
self.addEventListener('message', (event) => {
  // SkipWaiting can be used to immediately activate a waiting service worker.
  // This will also require a page refresh triggered by the main worker.
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
    return;
  }
  if (event.data === 'downloadOffline') {
    downloadOffline();
    return;
  }
});
// Download offline will check the RESOURCES for all files not in the cache
// and populate them.
async function downloadOffline() {
  var resources = [];
  var contentCache = await caches.open(CACHE_NAME);
  var currentContent = {};
  for (var request of await contentCache.keys()) {
    var key = request.url.substring(origin.length + 1);
    if (key == "") {
      key = "/";
    }
    currentContent[key] = true;
  }
  for (var resourceKey of Object.keys(RESOURCES)) {
    if (!currentContent[resourceKey]) {
      resources.push(resourceKey);
    }
  }
  return contentCache.addAll(resources);
}
// Attempt to download the resource online before falling back to
// the offline cache.
function onlineFirst(event) {
  return event.respondWith(
    fetch(event.request).then((response) => {
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch((error) => {
      return caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((response) => {
          if (response != null) {
            return response;
          }
          throw error;
        });
      });
    })
  );
}
