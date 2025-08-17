import { Request, Response } from 'express';
import { AppDataSource } from '../data-source.js';
import { Airport } from '../entities/Airport.js';
import { cache, cacheKeyForAirport } from '../utils/cache.js';

export async function getAirportByIata(req: Request, res: Response) {
  const { iata_code } = req.params as { iata_code: string };
  const key = cacheKeyForAirport(iata_code.toUpperCase());

  const cached = cache.get(key);
  if (cached) return res.json(cached);

  const repo = AppDataSource.getRepository(Airport);

  
  const airport = await repo
    .createQueryBuilder('airport')
    .leftJoinAndSelect('airport.city', 'city')
    .leftJoinAndSelect('city.country', 'country')
    .where('airport.iata_code = :code', { code: iata_code.toUpperCase() })
    .getOne();

  if (!airport) {
    return res.status(404).json({ error: `Airport with IATA ${iata_code} not found.` });
  }

  const payload = {
    airport: {
      id: airport.id,
      icao_code: airport.icao_code,
      iata_code: airport.iata_code,
      name: airport.name,
      type: airport.type,
      latitude_deg: airport.latitude_deg,
      longitude_deg: airport.longitude_deg,
      elevation_ft: airport.elevation_ft,
      address: {
        city: airport.city
          ? {
              id: airport.city.id,
              name: airport.city.name,
              country_id: airport.city.country ? airport.city.country.id : null,
              is_active: airport.city.is_active,
              lat: airport.city.lat,
              long: airport.city.long,
            }
          : null,
        country: airport.city?.country
          ? {
              id: airport.city.country.id,
              name: airport.city.country.name,
              country_code_two: airport.city.country.country_code_two,
              country_code_three: airport.city.country.country_code_three,
              mobile_code: airport.city.country.mobile_code,
              continent_id: airport.city.country.continent_id,
            }
          : null,
      },
    },
  };

  cache.set(key, payload);
  return res.json(payload);
}
