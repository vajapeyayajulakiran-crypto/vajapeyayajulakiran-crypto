import http from 'k6/http';
import { check, sleep } from 'k6';
import { Counter, Trend } from 'k6/metrics';
import { htmlReport } from 'https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js';
import { textSummary } from 'https://jslib.k6.io/k6-summary/0.0.1/index.js';

// --- Custom Counters for Server Hits ---
let server1Hits = new Counter('server_1_hits');
let server2Hits = new Counter('server_2_hits');
let server3Hits = new Counter('server_3_hits');

// --- Custom Trends ---
let loginTime = new Trend('login_time');
let dashboardTime = new Trend('dashboard_time');
let logoutTime = new Trend('logout_time');
let finalTransactionTime = new Trend('final_transaction_time');

// --- K6 Options ---
export let options = {
  vus: 50,
  duration: '1m',
  thresholds: {
    http_req_duration: ['p(95)<4000'],
    login_time: ['p(95)<4000'],
    dashboard_time: ['p(95)<4000'],
    logout_time: ['p(95)<4000'],
    final_transaction_time: ['p(95)<7000'],
    server_1_hits: ['count>0'],
    server_2_hits: ['count>0'],
    server_3_hits: ['count>0'],
  },
};

export default function () {
  const baseUrl = 'http://localhost:3000';
  const start = Date.now();

  let loginRes = http.post(`${baseUrl}/login`);
  loginTime.add(loginRes.timings.duration);
  check(loginRes, { 'login status is 200': (r) => r.status === 200 });
  countServerHits(loginRes);

  let dashboardRes = http.get(`${baseUrl}/dashboard`);
  dashboardTime.add(dashboardRes.timings.duration);
  check(dashboardRes, { 'dashboard status is 200': (r) => r.status === 200 });
  countServerHits(dashboardRes);

  let logoutRes = http.post(`${baseUrl}/logout`);
  logoutTime.add(logoutRes.timings.duration);
  check(logoutRes, { 'logout status is 200': (r) => r.status === 200 });
  countServerHits(logoutRes);

  const end = Date.now();
  finalTransactionTime.add(end - start);

  sleep(Math.random() * 1.5 + 0.5);
}

function countServerHits(res) {
  if (res.body.includes('Server 1')) server1Hits.add(1);
  else if (res.body.includes('Server 2')) server2Hits.add(1);
  else if (res.body.includes('Server 3')) server3Hits.add(1);
}

export function handleSummary(data) {
  return {
    stdout: textSummary(data, { indent: ' ', enableColors: true }),
    'loadtest-summary.html': htmlReport(data),
  };
}
