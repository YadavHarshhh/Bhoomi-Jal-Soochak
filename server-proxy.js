const express = require('express');
const fetch = require('node-fetch');
const cors = require('cors');

const app = express();
const PORT = 4000;

app.use(cors());

app.get('/wris-data', async (req, res) => {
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

    const response = await fetch(url.toString());
    if (!response.ok) {
      return res.status(response.status).send('Error fetching data from WRIS API');
    }
    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error('Proxy error:', error);
    res.status(500).send('Internal Server Error');
  }
});

app.listen(PORT, () => {
  console.log(`Proxy server running on http://localhost:${PORT}`);
});
