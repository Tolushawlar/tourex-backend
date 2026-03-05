import fetch from 'node-fetch';

const DUFFEL_API_KEY = process.env.DUFFEL_API_KEY;

export const searchFlights = async (req, res) => {
  try {
    const response = await fetch('https://api.duffel.com/air/offer_requests', {
      method: 'POST',
      headers: {
        'Duffel-Version': 'v2',
        'Authorization': `Bearer ${DUFFEL_API_KEY}`,
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify(req.body),
    });

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json(data);
    }

    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const searchAirports = async (req, res) => {
  try {
    const query = req.query.query;
    if (!query || query.length < 2) {
      return res.json({ data: [] });
    }

    const response = await fetch(
      `https://api.duffel.com/places/suggestions?query=${encodeURIComponent(query)}`,
      {
        headers: {
          'Duffel-Version': 'v2',
          'Authorization': `Bearer ${DUFFEL_API_KEY}`,
          'Accept': 'application/json',
        },
      }
    );

    const data = await response.json();

    const airports = (data.data || [])
      .filter((place) => place.type === 'airport')
      .map((place) => ({
        iata_code: place.iata_code,
        name: place.name,
        city_name: place.city_name || place.name,
      }));

    res.json({ data: airports });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getPopularPlaces = async (req, res) => {
  try {
    const popularCities = ['London', 'Paris', 'New York', 'Tokyo', 'Dubai', 'Rome'];
    const places = [];

    for (const city of popularCities) {
      const response = await fetch(
        `https://api.duffel.com/places/suggestions?query=${encodeURIComponent(city)}`,
        {
          headers: {
            'Duffel-Version': 'v2',
            'Authorization': `Bearer ${DUFFEL_API_KEY}`,
            'Accept': 'application/json',
          },
        }
      );

      const data = await response.json();
      const cityData = (data.data || []).find((place) => place.type === 'city');
      if (cityData) places.push(cityData);
    }

    res.json({ data: places });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
