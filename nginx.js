import http from 'k6/http';
import { check, sleep } from 'k6';
import { Trend } from 'k6/metrics';
import { htmlReport } from 'https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js';
import { textSummary } from 'https://jslib.k6.io/k6-summary/0.0.1/index.js';

// Custom Trend metrics
export let ResponseTime = new Trend('ResponseTime');
export let FinalTransactionTime = new Trend('FinalTransactionTime');

export let options = {
  vus: 200,
  duration: '30s',
  thresholds: {
    http_req_duration: ['p(95)<3000', 'p(99)<800'],
    ResponseTime: ['p(95)<3000'],
    FinalTransactionTime: ['p(95)<12000'],
    http_req_failed: ['rate<0.01'],
  },
};

export default function () {
  const start = Date.now(); // Start 

  let res = http.get('http://127.0.0.1/');

  check(res, {
    'status is 200': (r) => r.status === 200,
  });

  ResponseTime.add(res.timings.duration); // response time
  FinalTransactionTime.add(Date.now() - start); // Total time 

  sleep(1); 
}

export function handleSummary(data) {
  return {
    "stdout": textSummary(data, { indent: " ", enableColors: true }),
    "nginx-summary.html": htmlReport(data),
  };
}
