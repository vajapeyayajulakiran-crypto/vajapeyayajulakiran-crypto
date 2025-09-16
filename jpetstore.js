import { group, sleep, check } from "k6";
import http from "k6/http";
import { Trend, Counter, Rate } from 'k6/metrics';
import { htmlReport } from 'https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js';
import { parseHTML } from "k6/html";
import { textSummary } from 'https://jslib.k6.io/k6-summary/0.0.1/index.js';
import papaparse from 'https://jslib.k6.io/papaparse/5.1.1/index.js';
import { SharedArray } from 'k6/data';

const csvData = new SharedArray('users', function () {
  return papaparse
    .parse(open('./users.csv'), { header: true })
    .data
    .filter(row => row.username && row.username.trim() !== "" && row.password && row.password.trim() !== "");
});


// --- Response Metrics (27 APIs) ---
let api01ResponseTime = new Trend("api_01_response_time"); // Launch Page
let api02ResponseTime = new Trend("api_02_response_time"); // Signon Form
let api03ResponseTime = new Trend("api_03_response_time"); // Sign In
let api04ResponseTime = new Trend("api_04_response_time"); // Home after login
let api05ResponseTime = new Trend("api_05_response_time"); // FISH Category
let api06ResponseTime = new Trend("api_06_response_time"); // FISH Product
let api07ResponseTime = new Trend("api_07_response_time"); // Add FISH Item
let api08ResponseTime = new Trend("api_08_response_time"); // Home Page
let api09ResponseTime = new Trend("api_09_response_time"); // DOGS Category
let api10ResponseTime = new Trend("api_10_response_time"); // DOGS Product
let api11ResponseTime = new Trend("api_11_response_time"); // Add DOGS Item
let api12ResponseTime = new Trend("api_12_response_time"); // Home Page
let api13ResponseTime = new Trend("api_13_response_time"); // CATS Category
let api14ResponseTime = new Trend("api_14_response_time"); // CATS Product
let api15ResponseTime = new Trend("api_15_response_time"); // Add CATS Item
let api16ResponseTime = new Trend("api_16_response_time"); // Home Page
let api17ResponseTime = new Trend("api_17_response_time"); // REPTILES Category
let api18ResponseTime = new Trend("api_18_response_time"); // REPTILES Product
let api19ResponseTime = new Trend("api_19_response_time"); // Add REPTILES Item
let api20ResponseTime = new Trend("api_20_response_time"); // Home Page
let api21ResponseTime = new Trend("api_21_response_time"); // BIRDS Category
let api22ResponseTime = new Trend("api_22_response_time"); // BIRDS Product
let api23ResponseTime = new Trend("api_23_response_time"); // Add BIRDS Item
let api24ResponseTime = new Trend("api_24_response_time"); // Checkout Page
let api25ResponseTime = new Trend("api_25_response_time"); // New Order
let api26ResponseTime = new Trend("api_26_response_time"); // List Orders (My Orders page)
let api27ResponseTime = new Trend("api_27_response_time"); // Sign Off
let finalTransactionTime = new Trend("final_transaction_time"); // Total Transaction Time

// // Load Test 
// export let options = {
//   stages: [
//     { duration: '30s', target: 10 },  
//     { duration: '2m', target: 10 },
//     { duration: '30s', target: 0 }, 
//   ],

// // Stress Test
// export let options = {
//   stages: [
//     { duration: '2m', target: 10 }, 
//     { duration: '2m', target: 20 }, 
//     { duration: '2m', target: 30 }, 
//     { duration: '2m', target: 50 }, 
//     { duration: '2m', target: 70 }, 
//     { duration: '2m', target: 80 },
//     { duration: '2m', target: 90 },
//     { duration: '2m', target: 100 },
//     { duration: '2m', target: 0 },  
//   ],

// // Spike Test
// export let options = {
//   stages: [
//     { duration: '2m', target: 10 }, 
//     { duration: '10s', target: 100 }, 
//     { duration: '2m', target: 10 },
//     { duration: '30s', target: 0 },
//   ],

//   // Soak Test (Endurance Test)
// export let options = {
//   stages: [
//     { duration: '5m', target: 20 },
//     { duration: '2h', target: 20 }, 
//     { duration: '5m', target: 0 }, 
//   ],

export const options = {
  vus: 1,
  iterations: 1,
gracefulRampDown: '45s',

  thresholds: {
 http_req_duration: [
  'p(90)<1200',
  'p(95)<1300',
  'p(99)<1500'
],

  // http_req_failed: ['rate<=0.01'],
  final_transaction_time: ['p(95)<150000']
}
};

// --- Base ---
const BASE_URL = "https://jpetstore.aspectran.com";
const USERNAME = "j2ee";
const PASSWORD = "j2ee";

const commonHeaders = {
  "sec-ch-ua": "\"Google Chrome\";v=\"137\", \"Chromium\";v=\"137\", \"Not/A)Brand\";v=\"24\"",
  "sec-ch-ua-mobile": "?0",
  "sec-ch-ua-platform": "\"Windows\"",
  "upgrade-insecure-requests": "1",
  accept: "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8",
  "sec-fetch-site": "same-origin",
  "sec-fetch-mode": "navigate",
  "sec-fetch-user": "?1",
  "sec-fetch-dest": "document",
  "accept-encoding": "gzip, deflate, br, zstd",
  "accept-language": "en-US,en;q=0.9",
  priority: "u=0, i",
};

const THINK_TIME_MIN = 1; // Minimum sleep seconds
const THINK_TIME_MAX = 4; // Maximum sleep seconds

function randomSleep() {
  sleep(Math.random() * (THINK_TIME_MAX - THINK_TIME_MIN) + THINK_TIME_MIN);
}

// --- Login Function ---
function prepareLoginPayload(username, password) {
  return `username=${username}&password=${password}`;
}

  export default function () {
  const user = csvData[(__VU - 1) % csvData.length];
  const username = user.username;
  const password = user.password;
  const jar = http.cookieJar();
  const start = Date.now();

  // --- API 01: Launch Page ---
  group("API 01: Launch Page", () => {
    let res = http.get(`${BASE_URL}/`, { headers: commonHeaders, jar });
    check(res, { "API 01 status 200": (r) => r.status === 200 });
    api01ResponseTime.add(res.timings.duration);
    randomSleep();

  });

  // --- API 02: Signin ---
group("API 02: Sign In", () => {
  let loginPayload = prepareLoginPayload(username, password);
  let res = http.post(`${BASE_URL}/account/signon`, loginPayload, {
    headers: {
      ...commonHeaders,
      "content-type": "application/x-www-form-urlencoded",
      origin: BASE_URL,
      referer: `${BASE_URL}/account/signonForm`,
      "sec-fetch-mode": "cors",
    },
    jar,
  });
  if (!check(res, { "API 02 status 200": (r) => r.status === 200 })) {
    fail("Login failed. Stopping iteration!");
  }
  api02ResponseTime.add(res.timings.duration);
  randomSleep();
});


  // --- API 03: Signon Form ---
  group("API 03: Signon Form", () => {
    let res = http.get(`${BASE_URL}/account/signonForm`, { headers: commonHeaders, jar });
    check(res, { "API 03 status 200": (r) => r.status === 200 });
    api03ResponseTime.add(res.timings.duration);
    randomSleep();

  });

  // --- API 04: Home after login ---
  group("API 04: Home after login", () => {
    let res = http.get(`${BASE_URL}/`, { headers: commonHeaders, jar });
    check(res, { "API 04 status 200": (r) => r.status === 200 });
    api04ResponseTime.add(res.timings.duration);
    randomSleep();

  });

  // --- API 05: FISH Category ---
  group("API 05: FISH Category", () => {
    let res = http.get(`${BASE_URL}/categories/FISH`, { headers: commonHeaders, jar });
    check(res, { "API 05 status 200": (r) => r.status === 200 });
    api05ResponseTime.add(res.timings.duration);

    let productLinks = parseHTML(res.body).find("a[href*='/products/']").toArray();
    if (productLinks.length > 0) {
      let productLink = productLinks[Math.floor(Math.random() * productLinks.length)].attr("href");
      let productId = productLink.split("/").pop();
      randomSleep();


      // --- API 06: FISH Product ---
      res = http.get(`${BASE_URL}/products/${productId}`, { headers: commonHeaders, jar });
      check(res, { "API 06 status 200": (r) => r.status === 200 });
      api06ResponseTime.add(res.timings.duration);

      let itemLinks = parseHTML(res.body).find("a[href*='cart/addItemToCart']").toArray();
      if (itemLinks.length > 0) {
        let itemLink = itemLinks[Math.floor(Math.random() * itemLinks.length)].attr("href");
        let itemId = itemLink.split("itemId=")[1];
      randomSleep();


        // --- API 07: Add FISH Item ---
        res = http.get(`${BASE_URL}/cart/addItemToCart?itemId=${itemId}`, { headers: commonHeaders, jar });
        check(res, { "API 07 status 200 or 400": (r) => r.status === 200 || r.status === 400 });
        api07ResponseTime.add(res.timings.duration);
        randomSleep();

      }
    }
  });

  // --- API 08: Home Page ---
  group("API 08: Home Page", () => {
    let res = http.get(`${BASE_URL}/`, { headers: commonHeaders, jar });
    check(res, { "API 08 status 200": (r) => r.status === 200 });
    api08ResponseTime.add(res.timings.duration);
  randomSleep();

  });

  // --- API 09: DOGS Category ---
  group("API 09: DOGS Category", () => {
    let res = http.get(`${BASE_URL}/categories/DOGS`, { headers: commonHeaders, jar });
    check(res, { "API 09 status 200": (r) => r.status === 200 });
    api09ResponseTime.add(res.timings.duration);

    let productLinks = parseHTML(res.body).find("a[href*='/products/']").toArray();
    if (productLinks.length > 0) {
      let productLink = productLinks[Math.floor(Math.random() * productLinks.length)].attr("href");
      let productId = productLink.split("/").pop();
     randomSleep();


      // --- API 10: DOGS Product ---
      res = http.get(`${BASE_URL}/products/${productId}`, { headers: commonHeaders, jar });
      check(res, { "API 10 status 200": (r) => r.status === 200 });
      api10ResponseTime.add(res.timings.duration);

      let itemLinks = parseHTML(res.body).find("a[href*='cart/addItemToCart']").toArray();
      if (itemLinks.length > 0) {
        let itemLink = itemLinks[Math.floor(Math.random() * itemLinks.length)].attr("href");
        let itemId = itemLink.split("itemId=")[1];
        randomSleep();


        // --- API 11: Add DOGS Item ---
        res = http.get(`${BASE_URL}/cart/addItemToCart?itemId=${itemId}`, { headers: commonHeaders, jar });
        check(res, { "API 11 status 200 or 400": (r) => r.status === 200 || r.status === 400 });
        api11ResponseTime.add(res.timings.duration);
        randomSleep();

      }
    }
  });

  // --- API 12: Home Page ---
  group("API 12: Home Page", () => {
    let res = http.get(`${BASE_URL}/`, { headers: commonHeaders, jar });
    check(res, { "API 12 status 200": (r) => r.status === 200 });
    api12ResponseTime.add(res.timings.duration);
 randomSleep();

  });

  // --- API 13: CATS Category ---
  group("API 13: CATS Category", () => {
    let res = http.get(`${BASE_URL}/categories/CATS`, { headers: commonHeaders, jar });
    check(res, { "API 13 status 200": (r) => r.status === 200 });
    api13ResponseTime.add(res.timings.duration);

    let productLinks = parseHTML(res.body).find("a[href*='/products/']").toArray();
    if (productLinks.length > 0) {
      let productLink = productLinks[Math.floor(Math.random() * productLinks.length)].attr("href");
      let productId = productLink.split("/").pop();
      randomSleep();


      // --- API 14: CATS Product ---
      res = http.get(`${BASE_URL}/products/${productId}`, { headers: commonHeaders, jar });
      check(res, { "API 14 status 200": (r) => r.status === 200 });
      api14ResponseTime.add(res.timings.duration);

      let itemLinks = parseHTML(res.body).find("a[href*='cart/addItemToCart']").toArray();
      if (itemLinks.length > 0) {
        let itemLink = itemLinks[Math.floor(Math.random() * itemLinks.length)].attr("href");
        let itemId = itemLink.split("itemId=")[1];
        randomSleep();


        // --- API 15: Add CATS Item ---
        res = http.get(`${BASE_URL}/cart/addItemToCart?itemId=${itemId}`, { headers: commonHeaders, jar });
        check(res, { "API 15 status 200 or 400": (r) => r.status === 200 || r.status === 400 });
        api15ResponseTime.add(res.timings.duration);
       randomSleep();

      }
    }
  });

  // --- API 16: Home Page ---
  group("API 16: Home Page", () => {
    let res = http.get(`${BASE_URL}/`, { headers: commonHeaders, jar });
    check(res, { "API 16 status 200": (r) => r.status === 200 });
    api16ResponseTime.add(res.timings.duration);
    randomSleep();

  });

  // --- API 17: REPTILES Category ---
  group("API 17: REPTILES Category", () => {
    let res = http.get(`${BASE_URL}/categories/REPTILES`, { headers: commonHeaders, jar });
    check(res, { "API 17 status 200": (r) => r.status === 200 });
    api17ResponseTime.add(res.timings.duration);

    let productLinks = parseHTML(res.body).find("a[href*='/products/']").toArray();
    if (productLinks.length > 0) {
      let productLink = productLinks[Math.floor(Math.random() * productLinks.length)].attr("href");
      let productId = productLink.split("/").pop();
     randomSleep();


      // --- API 18: REPTILES Product ---
      res = http.get(`${BASE_URL}/products/${productId}`, { headers: commonHeaders, jar });
      check(res, { "API 18 status 200": (r) => r.status === 200 });
      api18ResponseTime.add(res.timings.duration);

      let itemLinks = parseHTML(res.body).find("a[href*='cart/addItemToCart']").toArray();
      if (itemLinks.length > 0) {
        let itemLink = itemLinks[Math.floor(Math.random() * itemLinks.length)].attr("href");
        let itemId = itemLink.split("itemId=")[1];
       randomSleep();


        // --- API 19: Add REPTILES Item ---
        res = http.get(`${BASE_URL}/cart/addItemToCart?itemId=${itemId}`, { headers: commonHeaders, jar });
        check(res, { "API 19 status 200 or 400": (r) => r.status === 200 || r.status === 400 });
        api19ResponseTime.add(res.timings.duration);
       randomSleep();

      }
    }
  });

  // --- API 20: Home Page ---
  group("API 20: Home Page", () => {
    let res = http.get(`${BASE_URL}/`, { headers: commonHeaders, jar });
    check(res, { "API 20 status 200": (r) => r.status === 200 });
    api20ResponseTime.add(res.timings.duration);
    randomSleep();

  });

  // --- API 21: BIRDS Category ---
  group("API 21: BIRDS Category", () => {
    let res = http.get(`${BASE_URL}/categories/BIRDS`, { headers: commonHeaders, jar });
    check(res, { "API 21 status 200": (r) => r.status === 200 });
    api21ResponseTime.add(res.timings.duration);

    let productLinks = parseHTML(res.body).find("a[href*='/products/']").toArray();
    if (productLinks.length > 0) {
      let productLink = productLinks[Math.floor(Math.random() * productLinks.length)].attr("href");
      let productId = productLink.split("/").pop();
     randomSleep();


      // --- API 22: BIRDS Product ---
      res = http.get(`${BASE_URL}/products/${productId}`, { headers: commonHeaders, jar });
      check(res, { "API 22 status 200": (r) => r.status === 200 });
      api22ResponseTime.add(res.timings.duration);

      let itemLinks = parseHTML(res.body).find("a[href*='cart/addItemToCart']").toArray();
      if (itemLinks.length > 0) {
        let itemLink = itemLinks[Math.floor(Math.random() * itemLinks.length)].attr("href");
        let itemId = itemLink.split("itemId=")[1];
       randomSleep();


        // --- API 23: Add BIRDS Item ---
        res = http.get(`${BASE_URL}/cart/addItemToCart?itemId=${itemId}`, { headers: commonHeaders, jar });
        check(res, { "API 23 status 200 or 400": (r) => r.status === 200 || r.status === 400 });
        api23ResponseTime.add(res.timings.duration);
       randomSleep();

      }
    }
  });

group("API 24: Checkout Page", () => {
  let res = http.get(`${BASE_URL}/order/newOrderForm`, { headers: commonHeaders, jar });
  if (!check(res, { "API 24 status 200": (r) => r.status === 200 })) {
    fail("Checkout page failed. Stopping iteration!");
  }
  api24ResponseTime.add(res.timings.duration);
  randomSleep();
});


  group("API 25: New Order", () => {
  let confirmPayload = "confirmed=true";
  let res = http.post(`${BASE_URL}/order/newOrder`, confirmPayload, {
    headers: {
      ...commonHeaders,
      "content-type": "application/x-www-form-urlencoded",
      origin: BASE_URL,
      referer: `${BASE_URL}/order/newOrderForm`,
    },
    jar,
  });
  if (!check(res, { "API 25 status 200": (r) => r.status === 200 })) {
    fail("Order creation failed. Stopping iteration!");
  }
  api25ResponseTime.add(res.timings.duration);
  randomSleep();
});

  // --- API 26: List Orders ---
  group("API 26: List Orders", () => {
    let res = http.get(`${BASE_URL}/order/listOrders`, { headers: commonHeaders, jar });
    check(res, { "API 26 status 200": (r) => r.status === 200 });
    api26ResponseTime.add(res.timings.duration);
    randomSleep();

  });

  // --- API 27: Sign Off ---
  group("API 27: Sign Off", () => {
    let res = http.get(`${BASE_URL}/account/signoff`, { headers: commonHeaders, jar });
    check(res, { "API 27 status 200": (r) => r.status === 200 });
    api27ResponseTime.add(res.timings.duration);
  });

  const end = Date.now();
  const totalTime = end - start;
  console.log(`Total transaction time: ${totalTime} ms`);
  finalTransactionTime.add(totalTime);
}

// export function handleSummary(data) {
//   return {
//     "result.html": htmlReport(data),
//     stdout: textSummary(data, { indent: " ", enableColors: true }),
//   };
// }


export function handleSummary(data) {
  console.log("----- Percentiles for All APIs -----");

  const metrics = data.metrics;
  const trendNames = [
    "api_01_response_time", "api_02_response_time", "api_03_response_time",
    "api_04_response_time", "api_05_response_time", "api_06_response_time",
    "api_07_response_time", "api_08_response_time", "api_09_response_time",
    "api_10_response_time", "api_11_response_time", "api_12_response_time",
    "api_13_response_time", "api_14_response_time", "api_15_response_time",
    "api_16_response_time", "api_17_response_time", "api_18_response_time",
    "api_19_response_time", "api_20_response_time", "api_21_response_time",
    "api_22_response_time", "api_23_response_time", "api_24_response_time",
    "api_25_response_time", "api_26_response_time", "api_27_response_time",
    "final_transaction_time"
  ];

  trendNames.forEach(name => {
    if (metrics[name] && metrics[name].percentiles) {
      const p90 = metrics[name].percentiles['0.90'];
      const p95 = metrics[name].percentiles['0.95'];
      const p99 = metrics[name].percentiles['0.99'];
      console.log(`${name} --> p(90): ${p90.toFixed(2)} ms, p(95): ${p95.toFixed(2)} ms, p(99): ${p99.toFixed(2)} ms`);
    } else {
      console.log(`${name} --> metric not found`);
    }
  });

  return {
    "result.html": htmlReport(data),
    stdout: textSummary(data, { indent: " ", enableColors: true }),
  };
}
