import { group, sleep, check } from "k6";
import http from "k6/http";
import { Trend } from "k6/metrics";
import { htmlReport } from 'https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js';

// --- Response Metrics ---
let api01ResponseTime = new Trend("api_01_response_time"); // launch
let api02ResponseTime = new Trend("api_02_response_time"); // login
let api03ResponseTime = new Trend("api_03_response_time"); // Home page
let api04ResponseTime = new Trend("api_04_response_time"); // wishlist
let api05ResponseTime = new Trend("api_05_response_time"); // shopping cart
let api06ResponseTime = new Trend("api_06_response_time"); // book list
let api07ResponseTime = new Trend("api_07_response_time"); // categories list
let api08ResponseTime = new Trend("api_08_response_time"); // add to cart
let api09ResponseTime = new Trend("api_09_response_time"); // view cart
let api10ResponseTime = new Trend("api_10_response_time"); // delete from cart
let api11ResponseTime = new Trend("api_11_response_time"); // logout - back to launch page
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
  check(resp, { "Login page status 200": (r) => r.status === 200 });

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
  check(resp, { "Login API status 200": (r) => r.status === 200 });

  let token = resp.json("token");
  let userId = resp.json("userId");

  return { token, userId };
}

export default function () {
  const jar = http.cookieJar();
  const scenarioStart = Date.now();

  group("BookCart Flow", function () {
    
    let creds = login("hellokiran02", "Hello@01", jar);
    console.log(`Function login result: token starts with: ${creds.token?.substring(0, 10)}, userId: ${creds.userId}`);

    let token = creds.token;
    let userId = creds.userId;

    // --- API 1: Launch ---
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
    console.log(`API 01 status code: ${resp.status}`);
    console.log(`API 01 response body: ${resp.body}`);
    check(resp, { "API 01: Launch Login Page status 200": (r) => r.status === 200 });
    api01ResponseTime.add(resp.timings.duration);
    console.log(`API 01: Launch - Response time: ${resp.timings.duration} ms`);

    // --- API 2: Login ---
    params = {
      headers: {
        "sec-ch-ua-platform": `"Windows"`,
        authorization: `Bearer ${token}`,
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
    resp = http.post(url, JSON.stringify({"username":"hellokiran02","password":"Hello@01"}), params);
    console.log(`API 02 status code: ${resp.status}`);
    console.log(`API 02 response body: ${resp.body}`);
    check(resp, { "API 02: Login status 200": (r) => r.status === 200 });
    api02ResponseTime.add(resp.timings.duration);
    console.log(`API 02: Login - Response time: ${resp.timings.duration} ms`);
    console.log(`User ID from login response: ${userId}`);

    // --- API 3: Home page ---
    let homeParams = {
      headers: {
        "sec-ch-ua": `"Google Chrome";v="137", "Chromium";v="137", "Not/A)Brand";v="24"`,
        "sec-ch-ua-mobile": `?0`,
        "sec-ch-ua-platform": `"Windows"`,
        "upgrade-insecure-requests": `1`,
        accept: `text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8`,
        "sec-fetch-site": `none`,
        "sec-fetch-mode": `navigate`,
        "sec-fetch-user": `?1`,
        "sec-fetch-dest": `document`,
        "accept-encoding": `gzip, deflate, br, zstd`,
        "accept-language": `en-US,en;q=0.9`,
        priority: `u=0, i`,
      },
    };
    url = `https://bookcart.azurewebsites.net/`;
    resp = http.get(url, homeParams);
    console.log(`API 03 status code: ${resp.status}`);
    console.log(`API 03 response body: ${resp.body}`);
    check(resp, { "API 03: Home page status 200": (r) => r.status === 200 });
    api03ResponseTime.add(resp.timings.duration);
    console.log(`API 03: Home page - Response time: ${resp.timings.duration} ms`);

    // --- Auth headers for further APIs ---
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

    // --- API 4: Wishlist ---
    url = `https://bookcart.azurewebsites.net/api/Wishlist/${userId}`;
    resp = http.get(url, params);
    console.log(`API 04 status code: ${resp.status}`);
    console.log(`API 04 response body: ${resp.body}`);
    check(resp, { "API 04: Wishlist status 200": (r) => r.status === 200 });
    api04ResponseTime.add(resp.timings.duration);
    console.log(`API 04: Wishlist - Response time: ${resp.timings.duration} ms`);

    // --- API 5: Shopping cart ---
    url = `https://bookcart.azurewebsites.net/api/shoppingcart/${userId}`;
    resp = http.get(url, params);
    console.log(`API 05 status code: ${resp.status}`);
    console.log(`API 05 response body: ${resp.body}`);
    check(resp, { "API 05: Shopping Cart status 200": (r) => r.status === 200 });
    api05ResponseTime.add(resp.timings.duration);
    console.log(`API 05: Shopping cart - Response time: ${resp.timings.duration} ms`);

    // --- API 6: Book list ---
    url = `https://bookcart.azurewebsites.net/api/book/`;
    resp = http.get(url, params);
    console.log(`API 06 status code: ${resp.status}`);
    console.log(`API 06 response body: ${resp.body}`);
    check(resp, { "API 06: Book List status 200": (r) => r.status === 200 });
    api06ResponseTime.add(resp.timings.duration);
    console.log(`API 06: Book list - Response time: ${resp.timings.duration} ms`);

    // --- API 7: Categories list ---
    url = `https://bookcart.azurewebsites.net/api/book/GetCategoriesList`;
    resp = http.get(url, params);
    console.log(`API 07 status code: ${resp.status}`);
    console.log(`API 07 response body: ${resp.body}`);
    check(resp, { "API 07: Categories List status 200": (r) => r.status === 200 });
    api07ResponseTime.add(resp.timings.duration);
    console.log(`API 07: Categories list - Response time: ${resp.timings.duration} ms`);

    // --- API 8: Add to cart ---
    url = `https://bookcart.azurewebsites.net/api/shoppingcart/addToCart/10145/${userId}`;
    resp = http.post(url, `{}`, params);
    console.log(`API 08 status code: ${resp.status}`);
    console.log(`API 08 response body: ${resp.body}`);
    check(resp, { "API 08: Add to cart status 200": (r) => r.status === 200 });
    api08ResponseTime.add(resp.timings.duration);
    console.log(`API 08: Add to cart - Response time: ${resp.timings.duration} ms`);

    // --- API 9: View cart ---
    url = `https://bookcart.azurewebsites.net/api/shoppingcart/${userId}`;
    resp = http.get(url, params);
    console.log(`API 09 status code: ${resp.status}`);
    console.log(`API 09 response body: ${resp.body}`);
    check(resp, { "API 09: View cart status 200": (r) => r.status === 200 });
    api09ResponseTime.add(resp.timings.duration);
    console.log(`API 09: View cart - Response time: ${resp.timings.duration} ms`);

    // --- API 10: Delete from cart ---
    resp = http.del(url, null, params);
    console.log(`API 10 status code: ${resp.status}`);
    console.log(`API 10 response body: ${resp.body}`);
    check(resp, { "API 10: Delete from cart status 200": (r) => r.status === 200 });
    api10ResponseTime.add(resp.timings.duration);
    console.log(`API 10: Delete from cart - Response time: ${resp.timings.duration} ms`);

    // --- API 11: Logout (back to login page) ---
    url = `https://bookcart.azurewebsites.net/login`;
    resp = http.get(url, params);
    console.log(`API 11 status code: ${resp.status}`);
    console.log(`API 11 response body: ${resp.body}`);
    check(resp, { "API 11: Logout - Back to login status 200": (r) => r.status === 200 });
    api11ResponseTime.add(resp.timings.duration);
    console.log(`API 11: Logout - Back to login - Response time: ${resp.timings.duration} ms`);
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
