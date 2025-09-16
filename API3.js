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
        { target: 2, duration: '30s' },
        { target: 2, duration: '1m30s' },
        { target: 0, duration: '30s' },
      ],
      gracefulRampDown: '30s',
      exec: 'scenario_1',
    },
  },
}

export function scenario_1() {
  let response

  group('page_1 - https://reqres.in/api/unknown', function () {
    response = http.get('https://reqres.in/api/unknown', {
      headers: {
      
      },
    })
    check(response, {
      'body contains pantone_value': response => response.body.includes('pantone_value'),
    })
    console.log(response);
  })

  // Automatically added sleep
  sleep(1)
}
