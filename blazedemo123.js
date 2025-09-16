import { sleep, check, group } from 'k6'
import http from 'k6/http'
// import { sleep,check, group } from 'k6'
// import http from 'k6/http'
import { SharedArray } from 'k6/data';
import { Trend } from 'k6/metrics';
let page1ResponseTime = new Trend('page_1_response_time');
let page2ResponseTime = new Trend('page_2_response_time');
let page3ResponseTime = new Trend('page_3_response_time');
let page4ResponseTime = new Trend('page_4_response_time');
let finalTransactionTime = new Trend('final_transaction_time');
import { htmlReport } from "https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js";

  const purchaseData = new SharedArray('Purchase Data', function () {
  return open("C:/Users/saikiran.v/Downloads/K6/Blazedata.CSV").split('\n').slice(1).map(row => {
    const [Name, Address, City, State, ZipCode, CreditCardNumber, Month, Year, NameOnCard] = row.split(',');
    return { Name, Address, City, State, ZipCode, CreditCardNumber, Month, Year, NameOnCard };
  });
});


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
        { target: 10, duration: '10s' },
        { target: 10, duration: '1m30s' },
        { target: 0, duration: '10s' },
      ],
      gracefulRampDown: '30s',
      exec: 'scenario_1',
    },
  },
}

export function scenario_1() {
 const userData = purchaseData[(__VU - 1) % purchaseData.length];
  console.log(`VU ${__VU}: Loaded user data: ${JSON.stringify(userData)}`); 
  let response;
  const vars = {};

  group('page_1 - https://blazedemo.com/', function () {

    //Lauchpagestart
    response = http.get('https://blazedemo.com/', {
      headers: {
        accept:
          'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7',
        'accept-encoding': 'gzip, deflate, br, zstd',
        'accept-language': 'en-US,en;q=0.9',
        'cache-control': 'no-cache',
        priority: 'u=0, i',
        'sec-ch-ua': '"Chromium";v="136", "Microsoft Edge";v="136", "Not.A/Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
        'sec-fetch-dest': 'document',
        'sec-fetch-mode': 'navigate',
        'sec-fetch-site': 'none',
        'sec-fetch-user': '?1',
        'upgrade-insecure-requests': '1',
      },
    })

    console.log(`Transaction Response Time (page_1): ${response.timings.duration} ms`);
    console.log(`Final Transaction (page_1) Response Time: ${response.timings.duration} ms`);

    check(response, {
      'body contains The is a sample': response => response.body.includes('The is a sample'),
    })
    const matches1 = [...response.body.matchAll(/<option value="(.*?)">(.*?)<\/option>/g)];
const cDepCity = matches1.map(match => match[1]); // Extract departure cities

// const matches1 = [...response.body.matchAll(/<option value="(.*?)">(.*?)<\/option>/g)];
// const cDepCity = matches1.map(match => match[1]); // Extract departure cities

if (cDepCity.length > 0) {
  let RandomcDepCity, RandomcArrCityity;
  do {
    RandomcDepCity = cDepCity[Math.floor(Math.random() * cDepCity.length)];
    const cArrCityity = cDepCity.map(match => match); // Assume same match for arrival cities
    RandomcArrCityity = cArrCityity[Math.floor(Math.random() * cArrCityity.length)];
  } while (RandomcDepCity === RandomcArrCityity); // Repeat until different

  vars['RandomcDepCity'] = RandomcDepCity;
  vars['RandomcArrCityity'] = RandomcArrCityity;

  console.log(`Final Departure: ${vars['RandomcDepCity']}, Arrival: ${vars['RandomcArrCityity']}`);
} else {
  throw new Error(`No cities found for VU ${__VU}`);
}
// console.log(`VU ${__VU} | Iteration ${__ITER}: Departure City: ${vars['RandomcDepCity']}, Arrival City: ${vars['RandomcArrCityity']}`);

    sleep(19.5)
  })

  group('page_2 - https://blazedemo.com/reserve.php', function () {

    //SelectingFlightStarts

    response = http.post(
      'https://blazedemo.com/reserve.php',
    
      {
        fromPort: 'Boston',
        toPort: 'New+York',
      },
      {
        headers: {
          accept:
            'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7',
          'accept-encoding': 'gzip, deflate, br, zstd',
          'accept-language': 'en-US,en;q=0.9',
          'cache-control': 'no-cache',
          'content-type': 'application/x-www-form-urlencoded',
          origin: 'https://blazedemo.com',
          priority: 'u=0, i',
          'sec-ch-ua': '"Chromium";v="136", "Microsoft Edge";v="136", "Not.A/Brand";v="99"',
          'sec-ch-ua-mobile': '?0',
          'sec-ch-ua-platform': '"Windows"',
          'sec-fetch-dest': 'document',
          'sec-fetch-mode': 'navigate',
          'sec-fetch-site': 'same-origin',
          'sec-fetch-user': '?1',
          'upgrade-insecure-requests': '1',
        },
      }
    )
    // Extract airline values using regex
const matches = [...response.body.matchAll(/<input type="hidden" value="(.*?)" name="airline">/g)];
const airlines = Array.from(new Set(matches.map(match => match[1]))); // Ensure uniqueness

if (airlines.length === 0) {
  throw new Error(`No airlines found for VU ${__VU}`);
}

// Randomly select an airline
const selectedAirline = airlines[Math.floor(Math.random() * airlines.length)];

vars['SelectedAirline'] = selectedAirline;

console.log(`Randomly selected airline: ${selectedAirline}`);

console.log(`Transaction Response Time (page_2): ${response.timings.duration} ms`);
console.log(`Final Transaction (page_2) Response Time: ${response.timings.duration} ms`);

    check(response, {
      'body contains Flights from ': response => response.body.includes('Flights from '),
    })
    sleep(8.2)
  })

  group('page_3 - https://blazedemo.com/purchase.php', function () {

    //PassengerDetails

    response = http.post(
      'https://blazedemo.com/purchase.php',
      {
        flight: '12',
        price: '765.32',
        airline: 'Virgin+America',
        fromPort: 'Boston',
        toPort: 'New+York',
      },
      {
        headers: {
          accept:
            'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7',
          'accept-encoding': 'gzip, deflate, br, zstd',
          'accept-language': 'en-US,en;q=0.9',
          'cache-control': 'no-cache',
          'content-type': 'application/x-www-form-urlencoded',
          origin: 'https://blazedemo.com',
          priority: 'u=0, i',
          'sec-ch-ua': '"Chromium";v="136", "Microsoft Edge";v="136", "Not.A/Brand";v="99"',
          'sec-ch-ua-mobile': '?0',
          'sec-ch-ua-platform': '"Windows"',
          'sec-fetch-dest': 'document',
          'sec-fetch-mode': 'navigate',
          'sec-fetch-site': 'same-origin',
          'sec-fetch-user': '?1',
          'upgrade-insecure-requests': '1',
        },
      }
    )

    console.log(`Transaction Response Time (page_3): ${response.timings.duration} ms`);
    console.log(`Final Transaction (page_3) Response Time: ${response.timings.duration} ms`);

    check(response, {
      'body contains Your flight': response => response.body.includes('Your flight'),
    })
    sleep(6.8)
  })
  

 group('page_4 - https://blazedemo.com/confirmation.php', function () {
  const payload = {
    _token: '',
    inputName: userData.Name,
    address: userData.Address,
    city: userData.City,
    state: userData.State,
    zipCode: userData.ZipCode,
    cardType: 'visa',
    creditCardNumber: userData.CreditCardNumber,
    creditCardMonth: userData.Month,
    creditCardYear: userData.Year,
    nameOnCard: userData.NameOnCard,
  };

  response = http.post(
    'https://blazedemo.com/confirmation.php',
    Object.entries(payload).map(([key, val]) => `${key}=${encodeURIComponent(val)}`).join('&'), // ✅ Convert to URL-encoded string
    {
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7',
        'Accept-Encoding': 'gzip, deflate, br, zstd',
        'Accept-Language': 'en-US,en;q=0.9',
        'Cache-Control': 'no-cache',
        'Origin': 'https://blazedemo.com',
        'Sec-Fetch-Dest': 'document',
        'Sec-Fetch-Mode': 'navigate',
        'Sec-Fetch-Site': 'same-origin',
        'Sec-Fetch-User': '?1',
        'Upgrade-Insecure-Requests': '1',
      },
    }
  );

    const match = response.body.match(/<td>Id<\/td>\s*<td>(.*?)<\/td>/);
  const confirmationId = match ? match[1] : null;

  if (confirmationId) {
    console.log(`Confirmation ID for VU ${__VU}: ${confirmationId}`);
  } else {
    console.error(`Confirmation ID not found in response for VU ${__VU}`);
  }

  console.log(`Transaction Response Time (page_4): ${response.timings.duration} ms`);
  console.log(`Final Transaction (page_4) Response Time: ${response.timings.duration} ms`);
  let page1ResponseTime = new Trend('page_1_response_time');
let page2ResponseTime = new Trend('page_2_response_time');
let page3ResponseTime = new Trend('page_3_response_time');
let page4ResponseTime = new Trend('page_4_response_time');
let finalTransactionTime = new Trend('final_transaction_time');

  check(response, {
    'body contains Thank you': res => res.body.includes('Thank you'),
  });
});
}

// This function generates an HTML summary report after the test is completed
export function handleSummary(data) {
  return {
    "summary.html": htmlReport(data), // Creates a report named "summary.html"
  };
}
