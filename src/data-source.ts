import 'reflect-metadata';
import { DataSource } from 'typeorm';
import dotenv from 'dotenv';
import { Airport } from './entities/Airport.js';
import { City } from './entities/City.js';
import { Country } from './entities/Country.js';

dotenv.config();

export const AppDataSource = new DataSource({
  type: 'sqlite',
  database: process.env.DB_PATH || './airport.sqlite',
  entities: [Airport, City, Country],
  synchronize: true, // For production, prefer migrations.
  logging: false
});