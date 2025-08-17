import { Request, Response, NextFunction } from 'express';

const IATA_REGEX = /^[A-Z]{3}$/;

export function validateIataParam(req: Request, res: Response, next: NextFunction) {
  const { iata_code } = req.params as { iata_code: string };
  if (!iata_code || !IATA_REGEX.test(iata_code.toUpperCase())) {
    return res.status(400).json({
      error: 'Invalid IATA code. Expect exactly 3 letters, e.g., "DEL".'
    });
  }
  // Normalize to uppercase for consistent querying
  req.params.iata_code = iata_code.toUpperCase();
  next();
}