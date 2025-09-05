const express = require('express');
const cors = require('cors');
const https = require('https');

const app = express();
const PORT = 4000;

app.use(cors());

app.get('/wris-data', (req, res) => {
  try {
    const { stateName, districtName, startDate, endDate, page, size } = req.query;

    const url = new URL('https://indiawris.gov.in/Dataset/Ground Water Level');
    url.searchParams.append('stateName', stateName);
    url.searchParams.append('districtName', districtName);
    url.searchParams.append('startdate', startDate);
    url.searchParams.append('enddate', endDate);
    url.searchParams.append('page', page);
    url.searchParams.append('size', size);
    url.searchParams.append('download', 'true');

    https.get(url.toString(), (response) => {
      let data = '';

      response.on('data', (chunk) => {
        data += chunk;
      });

      response.on('end', () => {
        try {
          const jsonData = JSON.parse(data);
          res.json(jsonData);
        } catch (parseError) {
          console.error('Parse error:', parseError);
          res.status(500).send('Error parsing WRIS API response');
        }
      });
    }).on('error', (error) => {
      console.error('HTTPS request error:', error);
      res.status(500).send('Error fetching data from WRIS API');
    });
  } catch (error) {
    console.error('Proxy error:', error);
    res.status(500).send('Internal Server Error');
  }
});

app.listen(PORT, () => {
  console.log(`Proxy server running on http://localhost:${PORT}`);
});
