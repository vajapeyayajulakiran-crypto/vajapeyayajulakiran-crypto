import http, { CookieJar } from 'k6/http';
import { sleep, check, group } from 'k6';
import { Trend } from 'k6/metrics';
import { htmlReport } from 'https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js';

// Custom trends
let page1ResponseTime = new Trend('page_1_response_time');
let page2ResponseTime = new Trend('page_2_response_time');
let page3ResponseTime = new Trend('page_3_response_time');
let finalTransactionTime = new Trend('final_transaction_time');

export const options = {
  vus: 1,
  iterations: 1,
  thresholds: {
    http_req_duration: ['p(95)<1000'],
    checks: ['rate>0.0'],
    page_1_response_time: ['avg<800', 'p(95)<1000'],
    page_2_response_time: ['avg<1000', 'p(95)<1200'],
    page_3_response_time: ['avg<800', 'p(95)<1000'],
    final_transaction_time: ['max<8000'],
  },
};

export default function () {
  const transactionStart = Date.now();
  const jar = new CookieJar();
  let response;
  let csrfToken = null;

  // Page 1 - GET login
  group('page_1 - GET login page', function () {
    response = http.get('https://admin-demo.nopcommerce.com/login?ReturnUrl=%2Fadmin%2F', {
      headers: {
        accept:
          'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8',
        'accept-encoding': 'gzip, deflate, br',
        'accept-language': 'en-US,en;q=0.9',
        'cache-control': 'max-age=0',
        'sec-ch-ua': '"Google Chrome";v="137", "Chromium";v="137", "Not/A)Brand";v="24"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
        'sec-fetch-dest': 'document',
        'sec-fetch-mode': 'navigate',
        'sec-fetch-site': 'none',
        'sec-fetch-user': '?1',
        'upgrade-insecure-requests': '1',
      },
      jar,
      redirects: 0,
    });

    // Handle redirect manually
    if (response.status === 302 && response.headers.Location) {
      console.log(`Redirecting to: ${response.headers.Location}`);
      response = http.get(response.headers.Location, {
        headers: {
          accept:
            'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8',
          'accept-encoding': 'gzip, deflate, br',
          'accept-language': 'en-US,en;q=0.9',
          'cache-control': 'max-age=0',
          'sec-ch-ua': '"Google Chrome";v="137", "Chromium";v="137", "Not/A)Brand";v="24"',
          'sec-ch-ua-mobile': '?0',
          'sec-ch-ua-platform': '"Windows"',
          'sec-fetch-dest': 'document',
          'sec-fetch-mode': 'navigate',
          'sec-fetch-site': 'same-origin',
          'sec-fetch-user': '?1',
          'upgrade-insecure-requests': '1',
        },
        jar,
      });
    }

    // Debug: show partial response body
    console.log('Login page body preview:\n' + response.body.substring(0, 1000));

    // Detect if blocked by Cloudflare or similar
    if (response.body.includes('Just a moment') || response.body.includes('cf-browser-verification')) {
      console.error('Blocked by anti-bot protection. Exiting...');
      return;
    }

    // Extract CSRF token
    const tokenMatch = response.body.match(/name="__RequestVerificationToken"[^>]*value="([^"]+)"/);
    csrfToken = tokenMatch ? tokenMatch[1] : null;
    console.log('Extracted CSRF Token: ' + csrfToken);

    check(response, {
      'status is 200': (r) => r.status === 200,
      'Welcome, please sign in!': (r) => r.body.includes('Welcome, please sign in!'),
    });
    check(null, {
      'CSRF token extracted': () => csrfToken !== null,
    });

    page1ResponseTime.add(response.timings.duration);
    sleep(0.5);
  });

  // Page 2 - POST login + GET dashboard
  group('page_2 - POST login and GET dashboard', function () {
    response = http.post(
      'https://admin-demo.nopcommerce.com/login?returnurl=%2Fadmin%2F',
      {
        Email: 'admin@yourstore.com',
        Password: 'admin',
        __RequestVerificationToken: csrfToken,
        RememberMe: 'false',
      },
      {
        headers: {
          'content-type': 'application/x-www-form-urlencoded',
          origin: 'https://admin-demo.nopcommerce.com',
          accept:
            'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8',
          'accept-encoding': 'gzip, deflate, br',
          'accept-language': 'en-US,en;q=0.9',
          'sec-fetch-mode': 'navigate',
          'sec-fetch-site': 'same-origin',
          'upgrade-insecure-requests': '1',
        },
        jar,
      }
    );

    response = http.get('https://admin-demo.nopcommerce.com/admin/', {
      headers: {
        accept:
          'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8',
        'accept-encoding': 'gzip, deflate, br',
        'accept-language': 'en-US,en;q=0.9',
        'sec-fetch-mode': 'navigate',
        'sec-fetch-site': 'same-origin',
        'upgrade-insecure-requests': '1',
      },
      jar,
    });

    check(response, {
      'body contains Dashboard': (r) => r.body.includes('Dashboard'),
    });

    page2ResponseTime.add(response.timings.duration);
    sleep(0.5);
  });

  // Page 3 - Logout
  group('page_3 - Logout flow', function () {
    http.get('https://admin-demo.nopcommerce.com/logout', {
      headers: {
        accept:
          'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8',
        'accept-encoding': 'gzip, deflate, br',
        'accept-language': 'en-US,en;q=0.9',
        'upgrade-insecure-requests': '1',
      },
      jar,
    });

    response = http.get('https://admin-demo.nopcommerce.com/login?ReturnUrl=%2Fadmin%2F', {
      headers: {
        accept:
          'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8',
        'accept-encoding': 'gzip, deflate, br',
        'accept-language': 'en-US,en;q=0.9',
        'upgrade-insecure-requests': '1',
      },
      jar,
    });

    check(response, {
      'body contains Defaults for admin area': (r) =>
        r.body.includes('Defaults for admin area'),
    });

    page3ResponseTime.add(response.timings.duration);
    sleep(0.5);
  });

  // Final transaction time
  finalTransactionTime.add(Date.now() - transactionStart);
}

export function handleSummary(data) {
  return {
    "summary.html": htmlReport(data),
  };
}