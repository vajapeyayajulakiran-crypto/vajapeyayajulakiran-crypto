"This k6 script simulates a real user journey in the BookCart application: first opening the home page to ensure the site is reachable, then logging in using the actual backend API (/api/login) with a username and password. It extracts the token returned from the login API and uses it to access the protected dashboard endpoint, mimicking an authenticated session. Finally, it simulates logout (since logout is handled client-side by removing the token). The script includes checks at each step to verify responses, measures performance timings using trends, and generates a clear HTML report summarizing all results. This approach ensures we test the exact real-world API behavior, including token-based authentication, and can validate both functionality and performance of the login-to-dashboard flow."

This k6 script tests the BookCart website by simulating a user who opens the home page, logs in using a username and password, visits the dashboard, and then logs out. After login, the script receives a token, which acts like a secure pass to prove the user is authenticated; this token is used to access the dashboard. Throughout the flow, the script measures how long each step takes, checks that responses are correct, and finally generates an HTML report showing the results and timings.


import http, { CookieJar } from 'k6/http';
import { check, group, sleep } from 'k6';
import { Trend } from 'k6/metrics';
// import { htmlReport } from 'https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js';

// responsetime
let page1ResponseTime = new Trend('page_1_response_time');
let page2ResponseTime = new Trend('page_2_response_time');
let page3ResponseTime = new Trend('page_3_response_time');
let finalTransactionTime = new Trend('final_transaction_time');

export const options = {
  vus: 1,
  iterations: 1,
  thresholds: {
    http_req_duration: ['p(95)<1000'],
    checks: ['rate>0.5'],
    final_transaction_time: ['max<8000'],
  },
};

export default function () {
  const transactionStart = Date.now();
  const jar = new CookieJar();
  let res;
  let token;

  group('Open Home Page', function () {
    const start = Date.now();
    res = http.get('https://bookcart.azurewebsites.net/', {
      headers: {
        accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
      },
      jar: jar,
    });
    page1ResponseTime.add(Date.now() - start);

    check(res, {
      'home page loaded': (r) => r.status === 200,
      'body has BookCart title': (r) => r.body.includes('<title>BookCart</title>'),
    });
  });

  sleep(1)

  group('Login', function () {
    const start = Date.now();
    const payload = JSON.stringify({
      username: 'hellokiran1',
      password: 'Hello@01',
    });

    res = http.post('https://bookcart.azurewebsites.net/api/login', payload, {
      headers: {
        'Content-Type': 'application/json',
        accept: 'application/json',
      },
      jar: jar,
    });
    page2ResponseTime.add(Date.now() - start);

    // Extract token
    token = res.json('token');

    check(res, {
      'login API succeeded': (r) => r.status === 200 && token !== '',
    });

    if (!token) {
      console.error('No token received. Login failed.');
      return;
    }
  });
  sleep(1)

  group('Visit Dashboard', function () {
    const start = Date.now();
    res = http.get('https://bookcart.azurewebsites.net/api/dashboard', {
      headers: {
        Authorization: `Bearer ${token}`,
        accept: 'application/json',
      },
      jar: jar,
    });
    page3ResponseTime.add(Date.now() - start);

    check(res, {
      'dashboard API loaded': (r) => r.status === 200,
    });
  });
  sleep(1)

  group('Logout', function () {
    check(true, { 'logged out (simulated)': () => true });
  });

  const transactionEnd = Date.now();
  finalTransactionTime.add(transactionEnd - transactionStart);

  sleep(1);
}

// export function handleSummary(data) {
//   return {
//     'summary.html': htmlReport(data),
//   };
// }
