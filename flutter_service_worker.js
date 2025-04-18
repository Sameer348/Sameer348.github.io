'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"assets/AssetManifest.bin": "9a35d70bd9328d9329693a01b906eabd",
"assets/AssetManifest.bin.json": "0c4c71c76b42d525fb669af9839a0e44",
"assets/AssetManifest.json": "4e4c41c45fc2b6afa15210902a93b369",
"assets/assets/anim/anim_welcome.json": "275fc588255973ac1fc59ff6929c3b96",
"assets/assets/anim/error_animation.json": "7c1d698ef18c56931b9b9e28780e5be2",
"assets/assets/anim/loading_animation.json": "202198e2fdee49ca928ee32abf1e7bfb",
"assets/assets/anim/nothingfound.json": "9d7cc071aef65252ade5bfdf14f9d18a",
"assets/assets/anim/not_found_animation.json": "d9f7a6f825b42d3c5e6c09c89840fd6f",
"assets/assets/anim/no_internet.json": "c74ff58534cd65395201279aeb09b35e",
"assets/assets/anim/pasword_changed.json": "2780cdc6e1cb997d7388941aa30cc35b",
"assets/assets/anim/typing.json": "c18bcefe8a4a813beb3b369db519a983",
"assets/assets/images/1.jpeg": "edf2ed12e02f825e8e35d6b825b30f48",
"assets/assets/images/2.jpeg": "28705c0d40df8b17c81e71909b41250c",
"assets/assets/images/3.jpeg": "4f084c0ecff5d62c11706d85abb0a4d1",
"assets/assets/images/about_us.png": "7e79c232164d35de2f9ca7b43cd9406c",
"assets/assets/images/about_us.svg": "7d5ddd9a0e417b755c8f81e39c3388e9",
"assets/assets/images/background.png": "f1fd2a0e5c3d395cb56e1d7714b00b15",
"assets/assets/images/bar.png": "0d3cda6ee31c4e461367f5a805272efb",
"assets/assets/images/bell.png": "ab28369ab0184cec1b127d7c3a3c0a43",
"assets/assets/images/blue_tick.png": "db119eb4e4807c11ccff68640101f6e8",
"assets/assets/images/bronze.png": "e4edaece16ddb7159660930b02e4b069",
"assets/assets/images/coin.png": "06e8ff415db48d8fa84aa6e295f49a7e",
"assets/assets/images/dollar.png": "2a616328cfdca5e2c73dbcf6ef4a73a4",
"assets/assets/images/error.png": "a7f8b2a4ae197e3d0ce6e0dbe6cfe6af",
"assets/assets/images/friends_req.png": "96fc55fe99ec0042d73d0e910a9d861b",
"assets/assets/images/home.png": "aa664e1efb7aaa161dc4ffa7a6fd639d",
"assets/assets/images/image1.jpg": "a72c2bd3229cbd58bb4c57a91020c061",
"assets/assets/images/logo.png": "46dcbe2686304f786539e2086b4a4a91",
"assets/assets/images/men.png": "47f731d4eb089f6a871c8726ef7578bd",
"assets/assets/images/men1.png": "83e3cf819f860326e0d774d71be2a6e2",
"assets/assets/images/men2.png": "3a777922b23190848bfc7e80227b2291",
"assets/assets/images/men3.png": "cbe16f193a85cbc2573a9adadcd39d46",
"assets/assets/images/person.png": "9a0ab705402bb9406177ea5a5e26c5f6",
"assets/assets/images/profile.png": "6a5834e4ad13513ffc8009f74dbd1af0",
"assets/assets/images/ratig_logo.svg": "5eefbb59a5911a134bbfaceed1fa1612",
"assets/assets/images/RatiQ%2520logo%25202.png": "f29bac937af943169382ba132ecff464",
"assets/assets/images/sale1.jpg": "edf2ed12e02f825e8e35d6b825b30f48",
"assets/assets/images/sale2.jpg": "fa107a2fa4be2879d41df6914d48ba9e",
"assets/assets/images/sale3.jpg": "e06a89bbae042f6ca518c6ed54fb5f55",
"assets/assets/images/sender.png": "e4ebe6297421a5f4cb930c6f697f6e87",
"assets/assets/images/spin.png": "db0da0fdd061d8bca30ae78db54bde40",
"assets/assets/images/spinner.png": "4629ac9e2d62de47f6f4fc7d2ee1c418",
"assets/assets/images/spin_button.png": "491d08127278226daf1eb787879a027f",
"assets/assets/images/star.png": "98d1cafb7d11bc964cc96f39645421a4",
"assets/assets/images/telegram.png": "0e8a508138ff517118c93af559ac6c29",
"assets/assets/images/tick.png": "72bc7b90a4603e5d950075220c26b115",
"assets/assets/images/u1.png": "0b2891b6906250e3bd13de92bba2a474",
"assets/assets/images/u2.png": "9cac235c865e1fccf58daac1e203a827",
"assets/assets/images/u3.png": "f6f16b6bd59aa072a4ff6ba12f541d37",
"assets/assets/images/u4.png": "511cd552ffa82c84752c4d9983378b08",
"assets/assets/images/u5.png": "6a83d7932ff2384f08bfe338fba75290",
"assets/assets/images/white_star.png": "0c2c29aa3c4932d5cc37077a93fc8078",
"assets/assets/images/withdraw_process.png": "99b6c01da83355610ed6a89be95118e8",
"assets/FontManifest.json": "dc3d03800ccca4601324923c0b1d6d57",
"assets/fonts/MaterialIcons-Regular.otf": "efa9218b6de1f9aa68ab5f68d904d07f",
"assets/NOTICES": "ffb6f10531f5502565a51fff791eca1b",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "33b7d9392238c04c131b6ce224e13711",
"assets/packages/fluttertoast/assets/toastify.css": "a85675050054f179444bc5ad70ffc635",
"assets/packages/fluttertoast/assets/toastify.js": "56e2c9cedd97f10e7e5f1cebd85d53e3",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"canvaskit/canvaskit.js": "86e461cf471c1640fd2b461ece4589df",
"canvaskit/canvaskit.js.symbols": "68eb703b9a609baef8ee0e413b442f33",
"canvaskit/canvaskit.wasm": "efeeba7dcc952dae57870d4df3111fad",
"canvaskit/chromium/canvaskit.js": "34beda9f39eb7d992d46125ca868dc61",
"canvaskit/chromium/canvaskit.js.symbols": "5a23598a2a8efd18ec3b60de5d28af8f",
"canvaskit/chromium/canvaskit.wasm": "64a386c87532ae52ae041d18a32a3635",
"canvaskit/skwasm.js": "f2ad9363618c5f62e813740099a80e63",
"canvaskit/skwasm.js.symbols": "80806576fa1056b43dd6d0b445b4b6f7",
"canvaskit/skwasm.wasm": "f0dfd99007f989368db17c9abeed5a49",
"canvaskit/skwasm_st.js": "d1326ceef381ad382ab492ba5d96f04d",
"canvaskit/skwasm_st.js.symbols": "c7e7aac7cd8b612defd62b43e3050bdd",
"canvaskit/skwasm_st.wasm": "56c3973560dfcbf28ce47cebe40f3206",
"favicon.ico": "b19a2c775e07f4c2005ac95a6895d373",
"flutter.js": "76f08d47ff9f5715220992f993002504",
"flutter_bootstrap.js": "f4debea3a8bccf6062b6908d5782bd17",
"icons/apple-touch-icon.png": "a6e45cadb85fd22cbca4ff8f6a85af57",
"icons/favicon.ico": "b19a2c775e07f4c2005ac95a6895d373",
"icons/icon-192-maskable.png": "0dd26c2d9e7b63a648644e6f826f5335",
"icons/Icon-192.png": "c6063cd945717dbfa70312daa27adfd2",
"icons/icon-512-maskable.png": "e4f7677ae040ae639607097b82da2392",
"icons/Icon-512.png": "f4f210d084e8d77bf393d8d5412e8727",
"index.html": "8a1b92b96efb06e13745fea2af4e36d0",
"/": "8a1b92b96efb06e13745fea2af4e36d0",
"main.dart.js": "e5fa07c7319c7e14553e85dce0846cd5",
"manifest.json": "001b9d8956836f735bcf47af49e0d794",
"version.json": "3ce8938e3b9305d29aa0d36e08210bc9"};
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
