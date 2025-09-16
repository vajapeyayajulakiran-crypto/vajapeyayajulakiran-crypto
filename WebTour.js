
// Creator: WebInspector 537.36

import { sleep, group, check } from 'k6'
import http from 'k6/http'

export const options = {}

export default function main() {
  let response

  group('page_2 - http://127.0.0.1:1080/WebTours/', function () {
    response = http.get('http://127.0.0.1:1080/WebTours/', {
      headers: {
        Accept:
          'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7',
        'Accept-Encoding': 'gzip, deflate, br, zstd',
        'Accept-Language': 'en-US,en;q=0.9',
        'Cache-Control': 'max-age=0',
        Connection: 'keep-alive',
        Host: '127.0.0.1:1080',
        'If-Modified-Since': 'Wed, 14 May 2025 10:25:02 GMT',
        'If-None-Match': '"700000001112c-16e-63515f63e1c01"',
        'Sec-Fetch-Dest': 'document',
        'Sec-Fetch-Mode': 'navigate',
        'Sec-Fetch-Site': 'none',
        'Sec-Fetch-User': '?1',
        'Upgrade-Insecure-Requests': '1',
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/136.0.0.0 Safari/537.36 Edg/136.0.0.0',
        'sec-ch-ua': '"Chromium";v="136", "Microsoft Edge";v="136", "Not.A/Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
      },
    })

    response = http.get('http://127.0.0.1:1080/WebTours/header.html', {
      headers: {
        Referer: 'http://127.0.0.1:1080/WebTours/',
        'Upgrade-Insecure-Requests': '1',
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/136.0.0.0 Safari/537.36 Edg/136.0.0.0',
        'sec-ch-ua': '"Chromium";v="136", "Microsoft Edge";v="136", "Not.A/Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
      },
    })

    response = http.get('http://127.0.0.1:1080/cgi-bin/welcome.pl?signOff=true', {
      headers: {
        Accept:
          'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7',
        'Accept-Encoding': 'gzip, deflate, br, zstd',
        'Accept-Language': 'en-US,en;q=0.9',
        Connection: 'keep-alive',
        Host: '127.0.0.1:1080',
        Referer: 'http://127.0.0.1:1080/WebTours/',
        'Sec-Fetch-Dest': 'frame',
        'Sec-Fetch-Mode': 'navigate',
        'Sec-Fetch-Site': 'same-origin',
        'Upgrade-Insecure-Requests': '1',
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/136.0.0.0 Safari/537.36 Edg/136.0.0.0',
        'sec-ch-ua': '"Chromium";v="136", "Microsoft Edge";v="136", "Not.A/Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
      },
    })

    response = http.get('http://127.0.0.1:1080/WebTours/images/hp_logo.png', {
      headers: {
        'sec-ch-ua-platform': '"Windows"',
        Referer: 'http://127.0.0.1:1080/WebTours/header.html',
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/136.0.0.0 Safari/537.36 Edg/136.0.0.0',
        'sec-ch-ua': '"Chromium";v="136", "Microsoft Edge";v="136", "Not.A/Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
      },
    })

    response = http.get('http://127.0.0.1:1080/WebTours/images/webtours.png', {
      headers: {
        'sec-ch-ua-platform': '"Windows"',
        Referer: 'http://127.0.0.1:1080/WebTours/header.html',
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/136.0.0.0 Safari/537.36 Edg/136.0.0.0',
        'sec-ch-ua': '"Chromium";v="136", "Microsoft Edge";v="136", "Not.A/Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
      },
    })
    const vars = {}
    response = http.get('http://127.0.0.1:1080/cgi-bin/nav.pl?in=home', {
      headers: {
        Accept:
          'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7',
        'Accept-Encoding': 'gzip, deflate, br, zstd',
        'Accept-Language': 'en-US,en;q=0.9',
        Connection: 'keep-alive',
        Host: '127.0.0.1:1080',
        Referer: 'http://127.0.0.1:1080/cgi-bin/welcome.pl?signOff=true',
        'Sec-Fetch-Dest': 'frame',
        'Sec-Fetch-Mode': 'navigate',
        'Sec-Fetch-Site': 'same-origin',
        'Upgrade-Insecure-Requests': '1',
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/136.0.0.0 Safari/537.36 Edg/136.0.0.0',
        'sec-ch-ua': '"Chromium";v="136", "Microsoft Edge";v="136", "Not.A/Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
      },
    })
    const matches = [...response.body.matchAll(/name="userSession" value="(.*?)"\/>/g)];
if (matches.length > 0) {
  const cSession = matches[0][1]; // Extract the first match (single value expected)
  vars['cSession'] = cSession; // Store the dynamic value for reuse
  console.log(`Extracted dynamic value (cSession): ${vars['cSession']}`);
} else {
  // Error handling if value is not found
  console.error('No cSession found in the response body!');
  throw new Error('Failed to extract cSession value (cSession). Script terminated.');
}

    response = http.get('http://127.0.0.1:1080/WebTours/home.html', {
      headers: {
        Referer: 'http://127.0.0.1:1080/cgi-bin/welcome.pl?signOff=true',
        'Upgrade-Insecure-Requests': '1',
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/136.0.0.0 Safari/537.36 Edg/136.0.0.0',
        'sec-ch-ua': '"Chromium";v="136", "Microsoft Edge";v="136", "Not.A/Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
      },
    })
    check(response, { 'body contains Welcome to the Web Tours site': response => response.body.includes('Welcome to the Web Tours site') })

    sleep(5)

    // LaunchEnd
    // LoginStart
    response = http.get('http://127.0.0.1:1080/WebTours/images/mer_login.gif', {
      headers: {
        'sec-ch-ua-platform': '"Windows"',
        Referer: 'http://127.0.0.1:1080/cgi-bin/nav.pl?in=home',
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/136.0.0.0 Safari/537.36 Edg/136.0.0.0',
        'sec-ch-ua': '"Chromium";v="136", "Microsoft Edge";v="136", "Not.A/Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
      },
    })

    response = http.post(
      'http://127.0.0.1:1080/cgi-bin/login.pl',
      {
        userSession: vars['cSession'],
        username: 'Kiran10',
        password: '1234',
        'login.x': '0',
        'login.y': '0',
        JSFormSubmit: 'off',
      },
      {
        headers: {
          Accept:
            'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7',
          'Accept-Encoding': 'gzip, deflate, br, zstd',
          'Accept-Language': 'en-US,en;q=0.9',
          'Cache-Control': 'max-age=0',
          Connection: 'keep-alive',
          'Content-Type': 'application/x-www-form-urlencoded',
          Host: '127.0.0.1:1080',
          Origin: 'http://127.0.0.1:1080',
          Referer: 'http://127.0.0.1:1080/cgi-bin/nav.pl?in=home',
          'Sec-Fetch-Dest': 'frame',
          'Sec-Fetch-Mode': 'navigate',
          'Sec-Fetch-Site': 'same-origin',
          'Sec-Fetch-User': '?1',
          'Upgrade-Insecure-Requests': '1',
          'User-Agent':
            'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/136.0.0.0 Safari/537.36 Edg/136.0.0.0',
          'sec-ch-ua': '"Chromium";v="136", "Microsoft Edge";v="136", "Not.A/Brand";v="99"',
          'sec-ch-ua-mobile': '?0',
          'sec-ch-ua-platform': '"Windows"',
        },
      }
    )

    response = http.get('http://127.0.0.1:1080/cgi-bin/nav.pl?page=menu&in=home', {
      headers: {
        Accept:
          'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7',
        'Accept-Encoding': 'gzip, deflate, br, zstd',
        'Accept-Language': 'en-US,en;q=0.9',
        Connection: 'keep-alive',
        Host: '127.0.0.1:1080',
        Referer: 'http://127.0.0.1:1080/cgi-bin/login.pl',
        'Sec-Fetch-Dest': 'frame',
        'Sec-Fetch-Mode': 'navigate',
        'Sec-Fetch-Site': 'same-origin',
        'Upgrade-Insecure-Requests': '1',
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/136.0.0.0 Safari/537.36 Edg/136.0.0.0',
        'sec-ch-ua': '"Chromium";v="136", "Microsoft Edge";v="136", "Not.A/Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
      },
    })

    response = http.get('http://127.0.0.1:1080/cgi-bin/login.pl?intro=true', {
      headers: {
        Accept:
          'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7',
        'Accept-Encoding': 'gzip, deflate, br, zstd',
        'Accept-Language': 'en-US,en;q=0.9',
        Connection: 'keep-alive',
        Host: '127.0.0.1:1080',
        Referer: 'http://127.0.0.1:1080/cgi-bin/login.pl',
        'Sec-Fetch-Dest': 'frame',
        'Sec-Fetch-Mode': 'navigate',
        'Sec-Fetch-Site': 'same-origin',
        'Upgrade-Insecure-Requests': '1',
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/136.0.0.0 Safari/537.36 Edg/136.0.0.0',
        'sec-ch-ua': '"Chromium";v="136", "Microsoft Edge";v="136", "Not.A/Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
      },
    })
    check(response, { 'body contains Using the menu to the left': response => response.body.includes('Using the menu to the left') })
    console.log(response); 
    // LoginEnd

    sleep(5)

    // ClickFlightsStart

    response = http.get('http://127.0.0.1:1080/WebTours/images/flights.gif', {
      headers: {
        Accept: 'image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8',
        'Accept-Encoding': 'gzip, deflate, br, zstd',
        'Accept-Language': 'en-US,en;q=0.9',
        Connection: 'keep-alive',
        Host: '127.0.0.1:1080',
        'If-Modified-Since': 'Wed, 14 May 2025 10:25:03 GMT',
        'If-None-Match': '"7000000011241-2d6-63515f65067fb"',
        Referer: 'http://127.0.0.1:1080/cgi-bin/nav.pl?page=menu&in=home',
        'Sec-Fetch-Dest': 'image',
        'Sec-Fetch-Mode': 'no-cors',
        'Sec-Fetch-Site': 'same-origin',
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/136.0.0.0 Safari/537.36 Edg/136.0.0.0',
        'sec-ch-ua': '"Chromium";v="136", "Microsoft Edge";v="136", "Not.A/Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
      },
    })

    response = http.get('http://127.0.0.1:1080/WebTours/images/itinerary.gif', {
      headers: {
        Accept: 'image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8',
        'Accept-Encoding': 'gzip, deflate, br, zstd',
        'Accept-Language': 'en-US,en;q=0.9',
        Connection: 'keep-alive',
        Host: '127.0.0.1:1080',
        'If-Modified-Since': 'Wed, 14 May 2025 10:25:03 GMT',
        'If-None-Match': '"7000000011355-2dd-63515f659fd0c"',
        Referer: 'http://127.0.0.1:1080/cgi-bin/nav.pl?page=menu&in=home',
        'Sec-Fetch-Dest': 'image',
        'Sec-Fetch-Mode': 'no-cors',
        'Sec-Fetch-Site': 'same-origin',
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/136.0.0.0 Safari/537.36 Edg/136.0.0.0',
        'sec-ch-ua': '"Chromium";v="136", "Microsoft Edge";v="136", "Not.A/Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
      },
    })

    response = http.get('http://127.0.0.1:1080/WebTours/images/in_home.gif', {
      headers: {
        Accept: 'image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8',
        'Accept-Encoding': 'gzip, deflate, br, zstd',
        'Accept-Language': 'en-US,en;q=0.9',
        Connection: 'keep-alive',
        Host: '127.0.0.1:1080',
        'If-Modified-Since': 'Wed, 14 May 2025 10:25:03 GMT',
        'If-None-Match': '"700000001130c-2b0-63515f65715d1"',
        Referer: 'http://127.0.0.1:1080/cgi-bin/nav.pl?page=menu&in=home',
        'Sec-Fetch-Dest': 'image',
        'Sec-Fetch-Mode': 'no-cors',
        'Sec-Fetch-Site': 'same-origin',
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/136.0.0.0 Safari/537.36 Edg/136.0.0.0',
        'sec-ch-ua': '"Chromium";v="136", "Microsoft Edge";v="136", "Not.A/Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
      },
    })

    response = http.get('http://127.0.0.1:1080/WebTours/images/signoff.gif', {
      headers: {
        Accept: 'image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8',
        'Accept-Encoding': 'gzip, deflate, br, zstd',
        'Accept-Language': 'en-US,en;q=0.9',
        Connection: 'keep-alive',
        Host: '127.0.0.1:1080',
        'If-Modified-Since': 'Wed, 14 May 2025 10:25:04 GMT',
        'If-None-Match': '"e0000000113ad-2ef-63515f65ebec1"',
        Referer: 'http://127.0.0.1:1080/cgi-bin/nav.pl?page=menu&in=home',
        'Sec-Fetch-Dest': 'image',
        'Sec-Fetch-Mode': 'no-cors',
        'Sec-Fetch-Site': 'same-origin',
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/136.0.0.0 Safari/537.36 Edg/136.0.0.0',
        'sec-ch-ua': '"Chromium";v="136", "Microsoft Edge";v="136", "Not.A/Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
      },
    })

    response = http.get('http://127.0.0.1:1080/cgi-bin/welcome.pl?page=search', {
      headers: {
        Accept:
          'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7',
        'Accept-Encoding': 'gzip, deflate, br, zstd',
        'Accept-Language': 'en-US,en;q=0.9',
        Connection: 'keep-alive',
        Host: '127.0.0.1:1080',
        Referer: 'http://127.0.0.1:1080/cgi-bin/nav.pl?page=menu&in=home',
        'Sec-Fetch-Dest': 'frame',
        'Sec-Fetch-Mode': 'navigate',
        'Sec-Fetch-Site': 'same-origin',
        'Sec-Fetch-User': '?1',
        'Upgrade-Insecure-Requests': '1',
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/136.0.0.0 Safari/537.36 Edg/136.0.0.0',
        'sec-ch-ua': '"Chromium";v="136", "Microsoft Edge";v="136", "Not.A/Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
      },
    })

    response = http.get('http://127.0.0.1:1080/cgi-bin/nav.pl?page=menu&in=flights', {
      headers: {
        Accept:
          'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7',
        'Accept-Encoding': 'gzip, deflate, br, zstd',
        'Accept-Language': 'en-US,en;q=0.9',
        Connection: 'keep-alive',
        Host: '127.0.0.1:1080',
        Referer: 'http://127.0.0.1:1080/cgi-bin/welcome.pl?page=search',
        'Sec-Fetch-Dest': 'frame',
        'Sec-Fetch-Mode': 'navigate',
        'Sec-Fetch-Site': 'same-origin',
        'Upgrade-Insecure-Requests': '1',
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/136.0.0.0 Safari/537.36 Edg/136.0.0.0',
        'sec-ch-ua': '"Chromium";v="136", "Microsoft Edge";v="136", "Not.A/Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
      },
    })

    response = http.get('http://127.0.0.1:1080/cgi-bin/reservations.pl?page=welcome', {
      headers: {
        Accept:
          'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7',
        'Accept-Encoding': 'gzip, deflate, br, zstd',
        'Accept-Language': 'en-US,en;q=0.9',
        Connection: 'keep-alive',
        Host: '127.0.0.1:1080',
        Referer: 'http://127.0.0.1:1080/cgi-bin/welcome.pl?page=search',
        'Sec-Fetch-Dest': 'frame',
        'Sec-Fetch-Mode': 'navigate',
        'Sec-Fetch-Site': 'same-origin',
        'Upgrade-Insecure-Requests': '1',
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/136.0.0.0 Safari/537.36 Edg/136.0.0.0',
        'sec-ch-ua': '"Chromium";v="136", "Microsoft Edge";v="136", "Not.A/Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
      },
    })
    const matches1 = [...response.body.matchAll(/value="(.*?)">(.*?)<\/option>/g)];
const cDepCity = matches1.map(match => match[1]); // Extract departure cities
 
// const matches1 = [...response.body.matchAll(/value="(.*?)">(.*?)<\/option>/g)];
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
 
 
const matches3 = [...response.body.matchAll(/name="seatType" value="(.*?)"/g)];
const cSeatType = matches3.map(match => match[1]); // Extract all category IDs
 
if (cSeatType.length > 0) {
  vars['RandomcSeatType'] = cSeatType[Math.floor(Math.random() * cSeatType.length)]; // Pick a random category
  console.log(`Extracted cSeatType: ${cSeatType.join(', ')}`);
  console.log(`VU ${__VU}: Selected Random cSeatType - ${vars['RandomcSeatType']}`);
} else {
  console.error(`VU ${__VU}: No cSeatType found! Failing this VU.`);
  throw new Error(`VU ${__VU} failed due to missing cSeatType.`);
}
 
 
const matches4 = [...response.body.matchAll(/name="seatPref" value="(.*?)"/g)];
const cSeatPref = matches4.map(match => match[1]); // Extract all category IDs
 
if (cSeatPref.length > 0) {
  vars['RandomccSeatPref'] = cSeatPref[Math.floor(Math.random() * cSeatPref.length)]; // Pick a random category
  console.log(`Extracted cSeatPref: ${cSeatPref.join(', ')}`);
  console.log(`VU ${__VU}: Selected Random cSeatPref - ${vars['RandomccSeatPref']}`);
} else {
  console.error(`VU ${__VU}: No cSeatPref found! Failing this VU.`);
  throw new Error(`VU ${__VU} failed due to missing cSeatPref.`);
}
 
// console.log(`Response Body: ${response.body}`);
   
   
// Capture today's date dynamically
const today = new Date(); // This gives the current date
 
// Clone today's date to calculate the return date
const returnDate = new Date(today);
returnDate.setDate(today.getDate() + 1); // Add 1 day for the return date
 
// Helper function to format dates as MM/DD/YYYY and URL-encode them
const formatDate = (date) =>
  encodeURIComponent(
    `${String(date.getMonth() + 1).padStart(2, '0')}/${String(date.getDate()).padStart(2, '0')}/${date.getFullYear()}`
  );
 
// Format and encode today's date and return date
const urlEncodedToday = formatDate(today);
const urlEncodedReturnDate = formatDate(returnDate);
 
// Log the results
console.log(`URL-Encoded Departure Date (Today): ${urlEncodedToday}`);
console.log(`URL-Encoded Return Date (Tomorrow): ${urlEncodedReturnDate}`);

sleep(5)

    // FlightsClickEnd
    // SeatBookingStarts

    response = http.get('http://127.0.0.1:1080/WebTours/images/button_next.gif', {
      headers: {
        Accept: 'image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8',
        'Accept-Encoding': 'gzip, deflate, br, zstd',
        'Accept-Language': 'en-US,en;q=0.9',
        Connection: 'keep-alive',
        Host: '127.0.0.1:1080',
        'If-Modified-Since': 'Wed, 14 May 2025 10:25:03 GMT',
        'If-None-Match': '"a00000001121f-2f6-63515f64d2df4"',
        Referer: 'http://127.0.0.1:1080/cgi-bin/reservations.pl?page=welcome',
        'Sec-Fetch-Dest': 'image',
        'Sec-Fetch-Mode': 'no-cors',
        'Sec-Fetch-Site': 'same-origin',
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/136.0.0.0 Safari/537.36 Edg/136.0.0.0',
        'sec-ch-ua': '"Chromium";v="136", "Microsoft Edge";v="136", "Not.A/Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
      },
    })

    response = http.get('http://127.0.0.1:1080/WebTours/images/in_flights.gif', {
      headers: {
        Accept: 'image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8',
        'Accept-Encoding': 'gzip, deflate, br, zstd',
        'Accept-Language': 'en-US,en;q=0.9',
        Connection: 'keep-alive',
        Host: '127.0.0.1:1080',
        'If-Modified-Since': 'Wed, 14 May 2025 10:25:03 GMT',
        'If-None-Match': '"70000000112f3-2d6-63515f65667a3"',
        Referer: 'http://127.0.0.1:1080/cgi-bin/nav.pl?page=menu&in=flights',
        'Sec-Fetch-Dest': 'image',
        'Sec-Fetch-Mode': 'no-cors',
        'Sec-Fetch-Site': 'same-origin',
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/136.0.0.0 Safari/537.36 Edg/136.0.0.0',
        'sec-ch-ua': '"Chromium";v="136", "Microsoft Edge";v="136", "Not.A/Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
      },
    })

    response = http.get('http://127.0.0.1:1080/WebTours/images/itinerary.gif', {
      headers: {
        'sec-ch-ua-platform': '"Windows"',
        Referer: 'http://127.0.0.1:1080/cgi-bin/nav.pl?page=menu&in=flights',
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/136.0.0.0 Safari/537.36 Edg/136.0.0.0',
        'sec-ch-ua': '"Chromium";v="136", "Microsoft Edge";v="136", "Not.A/Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
      },
    })

    response = http.get('http://127.0.0.1:1080/WebTours/images/home.gif', {
      headers: {
        Accept: 'image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8',
        'Accept-Encoding': 'gzip, deflate, br, zstd',
        'Accept-Language': 'en-US,en;q=0.9',
        Connection: 'keep-alive',
        Host: '127.0.0.1:1080',
        'If-Modified-Since': 'Wed, 14 May 2025 10:25:03 GMT',
        'If-None-Match': '"70000000112c6-2b0-63515f654ae4a"',
        Referer: 'http://127.0.0.1:1080/cgi-bin/nav.pl?page=menu&in=flights',
        'Sec-Fetch-Dest': 'image',
        'Sec-Fetch-Mode': 'no-cors',
        'Sec-Fetch-Site': 'same-origin',
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/136.0.0.0 Safari/537.36 Edg/136.0.0.0',
        'sec-ch-ua': '"Chromium";v="136", "Microsoft Edge";v="136", "Not.A/Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
      },
    })

    response = http.get('http://127.0.0.1:1080/WebTours/images/signoff.gif', {
      headers: {
        'sec-ch-ua-platform': '"Windows"',
        Referer: 'http://127.0.0.1:1080/cgi-bin/nav.pl?page=menu&in=flights',
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/136.0.0.0 Safari/537.36 Edg/136.0.0.0',
        'sec-ch-ua': '"Chromium";v="136", "Microsoft Edge";v="136", "Not.A/Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
      },
    })

    // response = http.post(
    //   'http://127.0.0.1:1080/cgi-bin/reservations.pl',
    //   // 'advanceDiscount=0&depart=${vars['RandomcDepCity']}&departDate=05%2F15%2F2025&arrive=${vars['RandomcArrCityity']}&returnDate=05%2F16%2F2025&numPassengers=1&seatPref=Window&seatType=Business&findFlights.x=40&findFlights.y=9&.cgifields=roundtrip%2CseatType%2CseatPref',
    //   `advanceDiscount=0&depart=${vars['RandomcDepCity']}&departDate=${urlEncodedToday}&arrive=${vars['RandomcArrCityity']}&returnDate=${urlEncodedReturnDate}&numPassengers=1&seatPref=${vars['RandomccSeatPref']}&seatType=${vars['RandomcSeatType']}&findFlights.x=46&findFlights.y=16&.cgifields=roundtrip%2CseatType%2CseatPref`,
    //   {
    //     headers: 
    //       Accept:
    //         'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7',
    //       'Accept-Encoding': 'gzip, deflate, br, zstd',
    //       'Accept-Language': 'en-US,en;q=0.9',
    //       'Cache-Control': 'max-age=0',
    //       Connection: 'keep-alive',
    //       'Content-Type': 'application/x-www-form-urlencoded',
    //       Host: '127.0.0.1:1080',
    //       Origin: 'http://127.0.0.1:1080',
    //       Referer: 'http://127.0.0.1:1080/cgi-bin/reservations.pl?page=welcome',
    //       'Sec-Fetch-Dest': 'frame',
    //       'Sec-Fetch-Mode': 'navigate',
    //       'Sec-Fetch-Site': 'same-origin',
    //       'Sec-Fetch-User': '?1',
    //       'Upgrade-Insecure-Requests': '1',
    //       'User-Agent':
    //         'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/136.0.0.0 Safari/537.36 Edg/136.0.0.0',
    //       'sec-ch-ua': '"Chromium";v="136", "Microsoft Edge";v="136", "Not.A/Brand";v="99"',
    //       'sec-ch-ua-mobile': '?0',
    //       'sec-ch-ua-platform': '"Windows"',
    //     },
    //   }
    // )
     response = http.post(
      'http://127.0.0.1:1080/cgi-bin/reservations.pl',
      'advanceDiscount=0&depart=${RandomcDepCity}&departDate=${urlEncodedDepartureDate}&arrive=${RandomcArrCityity}&returnDate=${urlEncodedReturnDate}&numPassengers=1&seatPref=${RandomccSeatPref}}&seatType=${RandomcSeatType}&findFlights.x=46&findFlights.y=16&.cgifields=roundtrip%2CseatType%2CseatPref',
      // `advanceDiscount=0&depart=${vars['RandomcDepCity']}&departDate=${urlEncodedToday}&arrive=${vars['RandomcArrCityity']}&returnDate=${urlEncodedReturnDate}&numPassengers=1&seatPref=${vars['RandomccSeatPref']}&seatType=${vars['RandomcSeatType']}&findFlights.x=46&findFlights.y=16&.cgifields=roundtrip%2CseatType%2CseatPref`,
 
      {
        headers: {
          Accept:
            'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7',
          'Accept-Encoding': 'gzip, deflate, br, zstd',
          'Accept-Language': 'en-US,en;q=0.9',
          'Cache-Control': 'no-cache',
          Connection: 'keep-alive',
          'Content-Type': 'application/x-www-form-urlencoded',
          Host: '127.0.0.1:1080',
          Origin: 'http://127.0.0.1:1080',
          Pragma: 'no-cache',
          Referer: 'http://127.0.0.1:1080/cgi-bin/reservations.pl?page=welcome',
          'Sec-Fetch-Dest': 'frame',
          'Sec-Fetch-Mode': 'navigate',
          'Sec-Fetch-Site': 'same-origin',
          'Sec-Fetch-User': '?1',
          'Upgrade-Insecure-Requests': '1',
          'User-Agent':
            'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/135.0.0.0 Safari/537.36 Edg/135.0.0.0',
          'sec-ch-ua': '"Microsoft Edge";v="135", "Not-A.Brand";v="8", "Chromium";v="135"',
          'sec-ch-ua-mobile': '?0',
          'sec-ch-ua-platform': '"Windows"',
        },
      }
    )
    const matches5 = [...response.body.matchAll(/name="outboundFlight" value="(.*?)"/g)];
const cOutBoundFlight = matches5.map(match => match[1]); // Extract all category IDs
 
if (cOutBoundFlight.length > 0) {
  vars['cRandomOutBoundFlight'] = cOutBoundFlight[Math.floor(Math.random() * cOutBoundFlight.length)]; // Pick a random category
  console.log(`Extracted cOutBoundFlight: ${cOutBoundFlight.join(', ')}`);
  console.log(`VU ${__VU}: Selected Random cOutBoundFlight - ${vars['cRandomOutBoundFlight']}`);
} else {
  console.error(`VU ${__VU}: No cOutBoundFlight found! Failing this VU.`);
  throw new Error(`VU ${__VU} failed due to missing cOutBoundFlight.`);
}
sleep(5)

    // SeatSelectionEnd
    // ChooseFlight

    response = http.get('http://127.0.0.1:1080/WebTours/images/button_next.gif', {
      headers: {
        'sec-ch-ua-platform': '"Windows"',
        Referer: 'http://127.0.0.1:1080/cgi-bin/reservations.pl',
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/136.0.0.0 Safari/537.36 Edg/136.0.0.0',
        'sec-ch-ua': '"Chromium";v="136", "Microsoft Edge";v="136", "Not.A/Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
      },
    })

    response = http.post(
      'http://127.0.0.1:1080/cgi-bin/reservations.pl',
      {
        outboundFlight: '282;1975;05/15/2025',
        numPassengers: '1',
        advanceDiscount: '0',
        // seatType: 'Business',
        // seatPref: 'Window',
        seatType: vars['RandomcSeatType'],
        seatPref: vars['RandomccSeatPref'],
        'reserveFlights.x': '44',
        'reserveFlights.y': '6',
      },
      {
        headers: {
          Accept:
            'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7',
          'Accept-Encoding': 'gzip, deflate, br, zstd',
          'Accept-Language': 'en-US,en;q=0.9',
          'Cache-Control': 'max-age=0',
          Connection: 'keep-alive',
          'Content-Type': 'application/x-www-form-urlencoded',
          Host: '127.0.0.1:1080',
          Origin: 'http://127.0.0.1:1080',
          Referer: 'http://127.0.0.1:1080/cgi-bin/reservations.pl',
          'Sec-Fetch-Dest': 'frame',
          'Sec-Fetch-Mode': 'navigate',
          'Sec-Fetch-Site': 'same-origin',
          'Sec-Fetch-User': '?1',
          'Upgrade-Insecure-Requests': '1',
          'User-Agent':
            'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/136.0.0.0 Safari/537.36 Edg/136.0.0.0',
          'sec-ch-ua': '"Chromium";v="136", "Microsoft Edge";v="136", "Not.A/Brand";v="99"',
          'sec-ch-ua-mobile': '?0',
          'sec-ch-ua-platform': '"Windows"',
        },
      }
    )

    sleep(5)
    // FlightSelectionEnd
    // PaymentStarts

    response = http.get('http://127.0.0.1:1080/WebTours/images/button_next.gif', {
      headers: {
        'sec-ch-ua-platform': '"Windows"',
        Referer: 'http://127.0.0.1:1080/cgi-bin/reservations.pl',
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/136.0.0.0 Safari/537.36 Edg/136.0.0.0',
        'sec-ch-ua': '"Chromium";v="136", "Microsoft Edge";v="136", "Not.A/Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
      },
    })

    

    response = http.post(
      'http://127.0.0.1:1080/cgi-bin/reservations.pl',
      {
        firstName: 'Kiran10',
        lastName: '1234',
        address1: '',
        address2: '',
        pass1: 'Kiran10+1234',
        creditCard: '1234567890',
        expDate: '',
        oldCCOption: '',
        numPassengers: '1',
        seatType: 'Business',
        seatPref: 'Window',
        outboundFlight: '282;1975;05/15/2025',
        advanceDiscount: '0',
        returnFlight: '',
        JSFormSubmit: 'off',
        'buyFlights.x': '70',
        'buyFlights.y': '9',
        '.cgifields': 'saveCC',
      },      {
        headers: {
          Accept:
            'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7',
          'Accept-Encoding': 'gzip, deflate, br, zstd',
          'Accept-Language': 'en-US,en;q=0.9',
          'Cache-Control': 'max-age=0',
          Connection: 'keep-alive',
          'Content-Type': 'application/x-www-form-urlencoded',
          Host: '127.0.0.1:1080',
          Origin: 'http://127.0.0.1:1080',
          Referer: 'http://127.0.0.1:1080/cgi-bin/reservations.pl',
          'Sec-Fetch-Dest': 'frame',
          'Sec-Fetch-Mode': 'navigate',
          'Sec-Fetch-Site': 'same-origin',
          'Sec-Fetch-User': '?1',
          'Upgrade-Insecure-Requests': '1',
          'User-Agent':
            'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/136.0.0.0 Safari/537.36 Edg/136.0.0.0',
          'sec-ch-ua': '"Chromium";v="136", "Microsoft Edge";v="136", "Not.A/Brand";v="99"',
          'sec-ch-ua-mobile': '?0',
          'sec-ch-ua-platform': '"Windows"',
        },
      }
    )

    

    response = http.get('http://127.0.0.1:1080/WebTours/images/bookanother.gif', {
      headers: {
        Accept: 'image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8',
        'Accept-Encoding': 'gzip, deflate, br, zstd',
        'Accept-Language': 'en-US,en;q=0.9',
        Connection: 'keep-alive',
        Host: '127.0.0.1:1080',
        'If-Modified-Since': 'Wed, 14 May 2025 10:25:03 GMT',
        'If-None-Match': '"70000000111f4-326-63515f64bd483"',
        Referer: 'http://127.0.0.1:1080/cgi-bin/reservations.pl',
        'Sec-Fetch-Dest': 'image',
        'Sec-Fetch-Mode': 'no-cors',
        'Sec-Fetch-Site': 'same-origin',
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/136.0.0.0 Safari/537.36 Edg/136.0.0.0',
        'sec-ch-ua': '"Chromium";v="136", "Microsoft Edge";v="136", "Not.A/Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
      },
    })

    response = http.get('http://127.0.0.1:1080/cgi-bin/welcome.pl?signOff=1', {
      headers: {
        Accept:
          'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7',
        'Accept-Encoding': 'gzip, deflate, br, zstd',
        'Accept-Language': 'en-US,en;q=0.9',
        Connection: 'keep-alive',
        Host: '127.0.0.1:1080',
        Referer: 'http://127.0.0.1:1080/cgi-bin/nav.pl?page=menu&in=flights',
        'Sec-Fetch-Dest': 'frame',
        'Sec-Fetch-Mode': 'navigate',
        'Sec-Fetch-Site': 'same-origin',
        'Sec-Fetch-User': '?1',
        'Upgrade-Insecure-Requests': '1',
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/136.0.0.0 Safari/537.36 Edg/136.0.0.0',
        'sec-ch-ua': '"Chromium";v="136", "Microsoft Edge";v="136", "Not.A/Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
      },
    })

    response = http.get('http://127.0.0.1:1080/cgi-bin/nav.pl?in=home', {
      headers: {
        Accept:
          'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7',
        'Accept-Encoding': 'gzip, deflate, br, zstd',
        'Accept-Language': 'en-US,en;q=0.9',
        Connection: 'keep-alive',
        Host: '127.0.0.1:1080',
        Referer: 'http://127.0.0.1:1080/cgi-bin/welcome.pl?signOff=1',
        'Sec-Fetch-Dest': 'frame',
        'Sec-Fetch-Mode': 'navigate',
        'Sec-Fetch-Site': 'same-origin',
        'Upgrade-Insecure-Requests': '1',
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/136.0.0.0 Safari/537.36 Edg/136.0.0.0',
        'sec-ch-ua': '"Chromium";v="136", "Microsoft Edge";v="136", "Not.A/Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
      },
    })

    response = http.get('http://127.0.0.1:1080/WebTours/home.html', {
      headers: {
        Accept:
          'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7',
        'Accept-Encoding': 'gzip, deflate, br, zstd',
        'Accept-Language': 'en-US,en;q=0.9',
        Connection: 'keep-alive',
        Host: '127.0.0.1:1080',
        'If-Modified-Since': 'Wed, 14 May 2025 10:25:02 GMT',
        'If-None-Match': '"7000000011111-551-63515f63cba60"',
        Referer: 'http://127.0.0.1:1080/cgi-bin/welcome.pl?signOff=1',
        'Sec-Fetch-Dest': 'frame',
        'Sec-Fetch-Mode': 'navigate',
        'Sec-Fetch-Site': 'same-origin',
        'Upgrade-Insecure-Requests': '1',
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/136.0.0.0 Safari/537.36 Edg/136.0.0.0',
        'sec-ch-ua': '"Chromium";v="136", "Microsoft Edge";v="136", "Not.A/Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
      },
    })

    sleep(5)
      // PaymentEnd
      // SignOff start


    response = http.get('http://127.0.0.1:1080/WebTours/images/mer_login.gif', {
      headers: {
        Accept: 'image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8',
        'Accept-Encoding': 'gzip, deflate, br, zstd',
        'Accept-Language': 'en-US,en;q=0.9',
        Connection: 'keep-alive',
        Host: '127.0.0.1:1080',
        'If-Modified-Since': 'Wed, 14 May 2025 10:25:04 GMT',
        'If-None-Match': '"7000000011380-2a7-63515f65c6d43"',
        Referer: 'http://127.0.0.1:1080/cgi-bin/nav.pl?in=home',
        'Sec-Fetch-Dest': 'image',
        'Sec-Fetch-Mode': 'no-cors',
        'Sec-Fetch-Site': 'same-origin',
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/136.0.0.0 Safari/537.36 Edg/136.0.0.0',
        'sec-ch-ua': '"Chromium";v="136", "Microsoft Edge";v="136", "Not.A/Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
      },
    })
  })
    // SignOffDone
  // Automatically added sleep
  // sleep(1)
}
