import { Router } from 'express';
import { getAirportByIata } from '../controllers/airport.controller.js';
import { validateIataParam } from '../middleware/validate.js';

const router = Router();

// GET /api/airport/:iata_code
router.get('/:iata_code', validateIataParam, getAirportByIata);

export default router;