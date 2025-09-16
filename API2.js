import { sleep, check, group } from 'k6'
import http from 'k6/http'

export const options = {
  // cloud: {
  //   distribution: { 'amazon:us:ashburn': { loadZone: 'amazon:us:ashburn', percent: 100 } },
  //   apm: [],
  // },
  thresholds: {},
  scenarios: {
    Scenario_1: {
      executor: 'ramping-vus',
      gracefulStop: '30s',
      stages: [
        { target: 2, duration: '10s' },
        { target: 2, duration: '1m30s' },
        { target: 0, duration: '10s' },
      ],
      gracefulRampDown: '30s',
      exec: 'scenario_1',
    },
  },
}

export function scenario_1() {
  let response

  group('page_2 - https://reqres.in/api/users?page=2', function () {
    response = http.get('https://reqres.in/api/users?page=2', {
      
    })
    check(response, { 'body contains last_name': response => response.body.includes('last_name') })
    console.log(response);
  })

  // Automatically added sleep
  sleep(1)
}
