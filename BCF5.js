import { group, sleep, check } from "k6";
import http from "k6/http";
import { Trend } from "k6/metrics";
import { htmlReport } from 'https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js';
import { textSummary } from 'https://jslib.k6.io/k6-summary/0.0.1/index.js';

// --- Response Metrics ---
let api01ResponseTime = new Trend("api_01_response_time"); // Launch
let api02ResponseTime = new Trend("api_02_response_time"); // Login
let api03ResponseTime = new Trend("api_03_response_time"); // Home Page
let api04ResponseTime = new Trend("api_04_response_time"); // Wishlist
let api05ResponseTime = new Trend("api_05_response_time"); // Shopping Cart
let api06ResponseTime = new Trend("api_06_response_time"); // Book List
let api07ResponseTime = new Trend("api_07_response_time"); // Categories List
let api08ResponseTime = new Trend("api_08_response_time"); // Add to Cart
let api09ResponseTime = new Trend("api_09_response_time"); // View Cart
let api10ResponseTime = new Trend("api_10_response_time"); // Increase Quantity
let api11ResponseTime = new Trend("api_11_response_time"); // Checkout
let api12ResponseTime = new Trend("api_12_response_time"); // My Orders
let api13ResponseTime = new Trend("api_13_response_time"); // Logout
let finalTransactionTime = new Trend("final_transaction_time"); // Total Transaction Time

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
      accept: `text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8`,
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
  console.log(`Login function extracted userId: ${userId}`);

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

    // --- API 01: Launch ---
    let params = {
      headers: {
        "sec-ch-ua": "\"Google Chrome\";v=\"137\", \"Chromium\";v=\"137\", \"Not/A)Brand\";v=\"24\"",
        "sec-ch-ua-mobile": "?0",
        "sec-ch-ua-platform": "\"Windows\"",
        "upgrade-insecure-requests": "1",
        accept: "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8",
        "sec-fetch-site": "none",
        "sec-fetch-mode": "navigate",
        "sec-fetch-user": "?1",
        "sec-fetch-dest": "document",
        "accept-encoding": "gzip, deflate, br, zstd",
        "accept-language": "en-US,en;q=0.9",
        priority: "u=0, i",
      },
      jar: jar,
    };

    let url = "https://bookcart.azurewebsites.net/login";
    let resp = http.get(url, params);
    console.log(`API 01 status code: ${resp.status}`);
    check(resp, { "API 01: Launch status 200": (r) => r.status === 200 });
    api01ResponseTime.add(resp.timings.duration);

    // --- API 02: Login ---
    params = {
      headers: {
        "sec-ch-ua-platform": "\"Windows\"",
        accept: "application/json, text/plain, */*",
        "sec-ch-ua": "\"Google Chrome\";v=\"137\", \"Chromium\";v=\"137\", \"Not/A)Brand\";v=\"24\"",
        "content-type": "application/json",
        "sec-ch-ua-mobile": "?0",
        origin: "https://bookcart.azurewebsites.net",
        "sec-fetch-site": "same-origin",
        "sec-fetch-mode": "cors",
        "sec-fetch-dest": "empty",
        referer: "https://bookcart.azurewebsites.net/login",
        "accept-encoding": "gzip, deflate, br, zstd",
        "accept-language": "en-US,en;q=0.9",
        priority: "u=1, i",
      },
      jar: jar,
    };

    url = "https://bookcart.azurewebsites.net/api/login";
    resp = http.post(url, JSON.stringify({ "username": "hellokiran02", "password": "Hello@01" }), params);
    console.log(`API 02 status code: ${resp.status}`);
    check(resp, { "API 02: Login status 200": (r) => r.status === 200 });
    token = resp.json("token");
    userId = resp.json("userId");
    console.log(`API 02 extracted userId: ${userId}`);
    api02ResponseTime.add(resp.timings.duration);

    // --- API 03: Home ---
    url = "https://bookcart.azurewebsites.net/";
    resp = http.get(url, params);
    console.log(`API 03 status code: ${resp.status}`);
    check(resp, { "API 03: Home status 200": (r) => r.status === 200 });
    api03ResponseTime.add(resp.timings.duration);

    // --- Common Params for authenticated APIs ---
    params = {
      headers: {
        "sec-ch-ua-platform": "\"Windows\"",
        authorization: `Bearer ${token}`,
        accept: "application/json, text/plain, */*",
        "sec-ch-ua": "\"Google Chrome\";v=\"137\", \"Chromium\";v=\"137\", \"Not/A)Brand\";v=\"24\"",
        "sec-ch-ua-mobile": "?0",
        "sec-fetch-site": "same-origin",
        "sec-fetch-mode": "cors",
        "sec-fetch-dest": "empty",
        referer: "https://bookcart.azurewebsites.net/login",
        "accept-encoding": "gzip, deflate, br, zstd",
        "accept-language": "en-US,en;q=0.9",
        priority: "u=1, i",
      },
      jar: jar,
    };

    // --- API 04: Wishlist ---
    url = `https://bookcart.azurewebsites.net/api/Wishlist/${userId}`;
    resp = http.get(url, params);
    console.log(`API 04 status code: ${resp.status}`);
    check(resp, { "API 04: Wishlist status 200": (r) => r.status === 200 });
    api04ResponseTime.add(resp.timings.duration);

    // --- API 05: Shopping Cart ---
    url = `https://bookcart.azurewebsites.net/api/shoppingcart/${userId}`;
    resp = http.get(url, params);
    console.log(`API 05 status code: ${resp.status}`);
    check(resp, { "API 05: Shopping Cart status 200": (r) => r.status === 200 });
    api05ResponseTime.add(resp.timings.duration);

    // --- API 06: Book List ---
    url = "https://bookcart.azurewebsites.net/api/book/";
    resp = http.get(url, params);
    console.log(`API 06 status code: ${resp.status}`);
    check(resp, { "API 06: Book List status 200": (r) => r.status === 200 });
    api06ResponseTime.add(resp.timings.duration);
    let books = resp.json();

    // --- API 07: Categories List ---
    url = "https://bookcart.azurewebsites.net/api/book/GetCategoriesList";
    resp = http.get(url, params);
    console.log(`API 07 status code: ${resp.status}`);
    check(resp, { "API 07: Categories List status 200": (r) => r.status === 200 });
    api07ResponseTime.add(resp.timings.duration);

    let selectedBooks = [];
    let numberOfBooksToAdd = 3;

    for (let i = 0; i < numberOfBooksToAdd; i++) {
      let book = books[Math.floor(Math.random() * books.length)];
      if (!selectedBooks.find(b => b.bookId === book.bookId)) {
        selectedBooks.push({ ...book, quantity: 1 });

        // --- API 08: Add to Cart ---
        url = `https://bookcart.azurewebsites.net/api/shoppingcart/addToCart/${book.bookId}/${userId}`;
        resp = http.post(url, {}, params);
        console.log(`API 08 (Book ${book.bookId}) status code: ${resp.status}`);
        check(resp, { [`API 08: Add Book ${book.bookId} to Cart status 200`]: (r) => r.status === 200 });
        api08ResponseTime.add(resp.timings.duration);
      }
    }

    // --- API 09: View Cart ---
    url = `https://bookcart.azurewebsites.net/api/shoppingcart/${userId}`;
    resp = http.get(url, params);
    console.log(`API 09 status code: ${resp.status}`);
    check(resp, { "API 09: View Cart status 200": (r) => r.status === 200 });
    api09ResponseTime.add(resp.timings.duration);

    // --- API 10: Increase Quantity ---
    let desiredQuantity = 2;
    selectedBooks[0].quantity = desiredQuantity;
    let increaseQtyUrl = `https://bookcart.azurewebsites.net/api/shoppingcart/addToCart/${selectedBooks[0].bookId}/${userId}`;
    let increaseQtyPayload = JSON.stringify({ quantity: desiredQuantity });
    let increaseQtyParams = {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
        "sec-ch-ua-platform": "\"Windows\"",
        accept: "application/json, text/plain, */*",
        "sec-ch-ua": "\"Google Chrome\";v=\"137\", \"Chromium\";v=\"137\", \"Not/A)Brand\";v=\"24\"",
        "sec-ch-ua-mobile": "?0",
        "sec-fetch-site": "same-origin",
        "sec-fetch-mode": "cors",
        "sec-fetch-dest": "empty",
        referer: "https://bookcart.azurewebsites.net/filter?category=fiction",
        "accept-encoding": "gzip, deflate, br, zstd",
        "accept-language": "en-US,en;q=0.9",
        priority: "u=1, i",
      },
    };
    resp = http.post(increaseQtyUrl, increaseQtyPayload, increaseQtyParams);
    console.log(`API 10 status code: ${resp.status}`);
    check(resp, { "API 10: Increase Quantity status 200": (r) => r.status === 200 });
    api10ResponseTime.add(resp.timings.duration);

    // --- API 11: Checkout ---
    url = `https://bookcart.azurewebsites.net/api/CheckOut/${userId}`;
    let totalCart = creds.selectedBooks?.reduce((sum, b) => sum + b.price * b.quantity, 0) ?? 0;
    let orderDetails = creds.selectedBooks?.map(b => ({
      book: {
        bookId: b.bookId,
        title: b.title,
        author: b.author,
        category: b.category,
        price: b.price,
        coverFileName: b.coverFileName
      },
      quantity: b.quantity
    })) ?? [];

    let checkoutPayload = JSON.stringify({
      orderDetails: orderDetails,
      cartTotal: totalCart
    });
    let checkoutParams = {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
        accept: "application/json, text/plain, */*",
        referer: "https://bookcart.azurewebsites.net/",
      },
    };
    resp = http.post(url, checkoutPayload, checkoutParams);
    console.log(`API 11 status code: ${resp.status}`);
    check(resp, { "API 11: Checkout status 200": (r) => r.status === 200 });
    api11ResponseTime.add(resp.timings.duration);

    let orderId = resp.json("orderId");
    console.log(`Captured Order ID from API 11 response: ${orderId}`);

    // --- API 12: My Orders Page ---
    let myOrdersUrl = "https://bookcart.azurewebsites.net/myorders";
    let myOrdersParams = {
      headers: {
        "sec-ch-ua-platform": "\"Windows\"",
        authorization: `Bearer ${token}`,
        accept: "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8",
        "sec-ch-ua": "\"Google Chrome\";v=\"137\", \"Chromium\";v=\"137\", \"Not/A)Brand\";v=\"24\"",
        "sec-ch-ua-mobile": "?0",
        "upgrade-insecure-requests": "1",
        "sec-fetch-site": "same-origin",
        "sec-fetch-mode": "navigate",
        "sec-fetch-user": "?1",
        "sec-fetch-dest": "document",
        "accept-encoding": "gzip, deflate, br, zstd",
        "accept-language": "en-US,en;q=0.9",
        priority: "u=0, i",
      },
    };
    resp = http.get(myOrdersUrl, myOrdersParams);
    console.log(`API 12 status code: ${resp.status}`);
    check(resp, { "API 12: My Orders page status 200": (r) => r.status === 200 });
    api12ResponseTime.add(resp.timings.duration);

    // --- API 13: Logout (back to login page) ---
    let logoutUrl = "https://bookcart.azurewebsites.net/login";

    resp = http.get(logoutUrl, {
      headers: {
        "sec-ch-ua-platform": "\"Windows\"",
        authorization: `Bearer ${token}`,
        accept: "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8",
        "sec-ch-ua": "\"Google Chrome\";v=\"137\", \"Chromium\";v=\"137\", \"Not/A)Brand\";v=\"24\"",
        "sec-ch-ua-mobile": "?0",
        "upgrade-insecure-requests": "1",
        "sec-fetch-site": "none",
        "sec-fetch-mode": "navigate",
        "sec-fetch-user": "?1",
        "sec-fetch-dest": "document",
        "accept-encoding": "gzip, deflate, br, zstd",
        "accept-language": "en-US,en;q=0.9",
        priority: "u=0, i",
      },
    });

    console.log(`API 13 status code: ${resp.status}`);
    check(resp, {
      "API 13: Logout status 200": (r) => r.status === 200,
    });
    api13ResponseTime.add(resp.timings.duration);

    sleep(1);
  });

  const scenarioEnd = Date.now();
  let transactionDuration = scenarioEnd - scenarioStart;
  console.log(`Total transaction time: ${transactionDuration} ms`);
  finalTransactionTime.add(transactionDuration);
}

export function handleSummary(data) {
  return {
    "stdout": textSummary(data, { indent: " ", enableColors: true }),
    "BCF5-summary.html": htmlReport(data),
  };
}

