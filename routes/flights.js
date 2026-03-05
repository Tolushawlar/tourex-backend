import express from 'express';
import { searchFlights, searchAirports, getPopularPlaces } from '../controllers/flightsController.js';

const router = express.Router();

router.post('/search', searchFlights);
router.get('/airports', searchAirports);
router.get('/places', getPopularPlaces);

export default router;
