import NodeCache from 'node-cache';

const ttl = Number(process.env.CACHE_TTL_SECONDS || 300); // default 5 mins
export const cache = new NodeCache({ stdTTL: ttl, checkperiod: Math.max(30, ttl / 2) });

export function cacheKeyForAirport(iata: string) {
  return `airport:${iata}`;
}