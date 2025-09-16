import { group, sleep, check } from "k6";
import http from "k6/http";
import { Trend } from "k6/metrics";
import { htmlReport } from 'https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js';

// Response Metrics
let api1ResponseTime = new Trend("api_1_response_time"); // login page (launch)
let api2ResponseTime = new Trend("api_2_response_time"); // login API
let api3ResponseTime = new Trend("api_3_response_time"); // Home page
let api4ResponseTime = new Trend("api_4_response_time"); // wishlist
let api5ResponseTime = new Trend("api_5_response_time"); // shopping cart
let api6ResponseTime = new Trend("api_6_response_time"); // book list
let api7ResponseTime = new Trend("api_7_response_time"); // categories list
let api8ResponseTime = new Trend("api_8_response_time"); // Logout
let finalTransactionTime = new Trend("final_transaction_time"); // total user journey time

export const options = {
  vus: 1,
  iterations: 1,
  thresholds: {
    http_req_duration: ["p(95)<3000"],
    http_req_failed: ["rate<0.01"],
    final_transaction_time: ["p(95)<12000"],
  },
};

// Login Function 
function login(username, password, jar) {
  // --- API 01: launch ---
  let params = {
    headers: {
      "sec-ch-ua": `"Google Chrome";v="137", "Chromium";v="137", "Not/A)Brand";v="24"`,
      "sec-ch-ua-mobile": `?0`,
      "sec-ch-ua-platform": `"Windows"`,
      "upgrade-insecure-requests": `1`,
      accept: `text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7`,
      "sec-fetch-site": `none`,
      "sec-fetch-mode": `navigate`,
      "sec-fetch-user": `?1`,
      "sec-fetch-dest": `document`,
      "accept-encoding": `gzip, deflate, br, zstd`,
      "accept-language": `en-US,en;q=0.9`,
      priority: `u=0, i`,
    },
    jar: jar,
  };

  let url = `https://bookcart.azurewebsites.net/login`;
  let resp = http.get(url, params);
  check(resp, { "API 01: Launch page status 200": (r) => r.status === 200 });
  api1ResponseTime.add(resp.timings.duration);
  console.log(`API 01: Launch page response time: ${resp.timings.duration} ms`);

  // --- API 02: Login ---
  params = {
    headers: {
      "sec-ch-ua-platform": `"Windows"`,
      accept: `application/json, text/plain, */*`,
      "sec-ch-ua": `"Google Chrome";v="137", "Chromium";v="137", "Not/A)Brand";v="24"`,
      "content-type": `application/json`,
      "sec-ch-ua-mobile": `?0`,
      origin: `https://bookcart.azurewebsites.net`,
      "sec-fetch-site": `same-origin`,
      "sec-fetch-mode": `cors`,
      "sec-fetch-dest": `empty`,
      referer: `https://bookcart.azurewebsites.net/login`,
      "accept-encoding": `gzip, deflate, br, zstd`,
      "accept-language": `en-US,en;q=0.9`,
      priority: `u=1, i`,
    },
    jar: jar,
  };

  url = `https://bookcart.azurewebsites.net/api/login`;
  resp = http.post(url, JSON.stringify({ username: username, password: password }), params);
  check(resp, { "API 02: Login API status 200": (r) => r.status === 200 });
  api2ResponseTime.add(resp.timings.duration);
  console.log(`API 02: Login API response time: ${resp.timings.duration} ms`);

  let token = resp.json("token");
  let userId = resp.json("userId");

  return { token, userId };
}

export default function () {
  const jar = http.cookieJar();
  const scenarioStart = Date.now();

  group("Default group", function () {
    let creds = login("hellokiran02", "Hello@01", jar);
    let token = creds.token;
    let userId = creds.userId;

    // --- API 03: Home page ---
    let params = {
      headers: {
        "sec-ch-ua": `"Google Chrome";v="137", "Chromium";v="137", "Not/A)Brand";v="24"`,
        "sec-ch-ua-mobile": `?0`,
        "sec-ch-ua-platform": `"Windows"`,
        "upgrade-insecure-requests": `1`,
        accept: `text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7`,
        "sec-fetch-site": `none`,
        "sec-fetch-mode": `navigate`,
        "sec-fetch-user": `?1`,
        "sec-fetch-dest": `document`,
        "accept-encoding": `gzip, deflate, br, zstd`,
        "accept-language": `en-US,en;q=0.9`,
        priority: `u=0, i`,
      },
      jar: jar,
    };
    let url = `https://bookcart.azurewebsites.net/`;
    let resp = http.get(url, params);
    check(resp, { "API 03: Home page status 200": (r) => r.status === 200 });
    api3ResponseTime.add(resp.timings.duration);
    console.log(`API 03: Home page response time: ${resp.timings.duration} ms`);

    // Authenticated headers setup
    params = {
      headers: {
        "sec-ch-ua-platform": `"Windows"`,
        authorization: `Bearer ${token}`,
        accept: `application/json, text/plain, */*`,
        "sec-ch-ua": `"Google Chrome";v="137", "Chromium";v="137", "Not/A)Brand";v="24"`,
        "sec-ch-ua-mobile": `?0`,
        "sec-fetch-site": `same-origin`,
        "sec-fetch-mode": `cors`,
        "sec-fetch-dest": `empty`,
        referer: `https://bookcart.azurewebsites.net/login`,
        "accept-encoding": `gzip, deflate, br, zstd`,
        "accept-language": `en-US,en;q=0.9`,
        priority: `u=1, i`,
      },
      jar: jar,
    };

    // --- API 04: Wishlist ---
    url = http.url`https://bookcart.azurewebsites.net/api/Wishlist/${userId}`;
    resp = http.request("GET", url, null, params);
    check(resp, { "API 04: Wishlist status 200": (r) => r.status === 200 });
    api4ResponseTime.add(resp.timings.duration);
    console.log(`API 04: Wishlist response time: ${resp.timings.duration} ms`);

    // --- API 05: Shopping cart ---
    url = http.url`https://bookcart.azurewebsites.net/api/shoppingcart/${userId}`;
    resp = http.request("GET", url, null, params);
    check(resp, { "API 05: Shopping cart status 200": (r) => r.status === 200 });
    api5ResponseTime.add(resp.timings.duration);
    console.log(`API 05: Shopping cart response time: ${resp.timings.duration} ms`);

    // --- API 06: Book list ---
    url = http.url`https://bookcart.azurewebsites.net/api/book/`;
    resp = http.request("GET", url, null, params);
    check(resp, { "API 06: Book list status 200": (r) => r.status === 200 });
    api6ResponseTime.add(resp.timings.duration);
    console.log(`API 06: Book list response time: ${resp.timings.duration} ms`);

    // --- API 07: Categories list ---
    url = http.url`https://bookcart.azurewebsites.net/api/book/GetCategoriesList`;
    resp = http.request("GET", url, null, params);
    check(resp, { "API 07: Categories list status 200": (r) => r.status === 200 });
    api7ResponseTime.add(resp.timings.duration);
    console.log(`API 07: Categories list response time: ${resp.timings.duration} ms`);

    // --- API 08: Logout - Back to launch page ---
    params = {
      headers: {
        "sec-ch-ua": `"Google Chrome";v="137", "Chromium";v="137", "Not/A)Brand";v="24"`,
        "sec-ch-ua-mobile": `?0`,
        "sec-ch-ua-platform": `"Windows"`,
        "upgrade-insecure-requests": `1`,
        accept: `text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7`,
        "sec-fetch-site": `same-origin`,
        "sec-fetch-mode": `navigate`,
        "sec-fetch-user": `?1`,
        "sec-fetch-dest": `document`,
        "accept-encoding": `gzip, deflate, br, zstd`,
        "accept-language": `en-US,en;q=0.9`,
        priority: `u=0, i`,
      },
      jar: jar,
    };
    url = http.url`https://bookcart.azurewebsites.net/`;
    resp = http.request("GET", url, null, params);
    check(resp, { "API 08: Logout page status 200": (r) => r.status === 200 });
    api8ResponseTime.add(resp.timings.duration);
    console.log(`API 08: Logout page response time: ${resp.timings.duration} ms`);
  });

  const scenarioEnd = Date.now();
  const totalTime = scenarioEnd - scenarioStart;
  finalTransactionTime.add(totalTime);
  console.log(`Total transaction time: ${totalTime} ms`);

  sleep(1);
}

export function handleSummary(data) {
  return {
    "summary.html": htmlReport(data),
  };
}
