const express = require('express');
const axios = require('axios');
const cors = require('cors');

const app = express();
const port = 3000;

app.use(cors()); 

app.get('/weather', async (req, res) => {
  try {
    const city = req.query.city;
    if (!city) {
      return res.status(400).json({ error: 'Thiếu city' });
      console.log('thieu city');  
    }

    const access_key = 'b0bcb87842b099d08e7c3ec5f87f690f';
    const url = `http://api.weatherstack.com/current?access_key=${access_key}&query=${city}`;

    const response = await axios.get(url);

    if (response.data.error) {
      return res.status(400).json({ error: response.data.error.info });
    }

    const data = response.data;
    const weather = {
      location: data.location.name,
      region: data.location.region,
      country: data.location.country,
      temperature: data.current.temperature,
      wind_speed: data.current.wind_speed,
      humidity: data.current.humidity
    };

    res.json(weather);
  } catch (err) {
    res.status(500).json({ error: 'Lỗi server', detail: err.message });
  }
});

app.listen(port, () => {
  console.log(`✅ Server chạy tại http://localhost:${port}`);
});
