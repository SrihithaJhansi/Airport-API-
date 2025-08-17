import * as fs from "fs";
import * as path from "path";
import { AppDataSource } from "../data-source.js";
import { Airport } from "../entities/Airport.js";
import csv from "csv-parser";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function seed() {
  await AppDataSource.initialize();
  console.log("✅ Database connected...");

  const filePath = path.join(__dirname, "airport.csv");
  const airports: Partial<Airport>[] = [];

  await new Promise<void>((resolve, reject) => {
    fs.createReadStream(filePath)
      .pipe(csv())
      .on("data", (row) => {
        airports.push({
          id: row.id ? parseInt(row.id) : undefined,
          icao_code: row.icao_code || null,
          iata_code: row.iata_code || null,
          name: row.name || null,
          type: row.type || null,
          city_id: row.city_id ? parseInt(row.city_id) : null,
          country_id: row.country_id ? parseInt(row.country_id) : null,
          continent_id: row.continent_id ? parseInt(row.continent_id) : null,
          website_url: row.website_url || null,
          created_at: row.created_at ? new Date(row.created_at) : new Date(),
          updated_at: row.updated_at ? new Date(row.updated_at) : new Date(),
          latitude_deg: row.latitude_deg ? parseFloat(row.latitude_deg) : null,
          longitude_deg: row.longitude_deg ? parseFloat(row.longitude_deg) : null,
          elevation_ft: row.elevation_ft ? parseInt(row.elevation_ft) : null,
          wikipedia_link: row.wikipedia_link || null,
        });
      })
      .on("end", () => {
        console.log("✅ CSV file parsed successfully");
        resolve();
      })
      .on("error", reject);
  });

  try {
    await AppDataSource.manager.save(Airport, airports);
    console.log("✅ Data inserted successfully");
  } catch (err) {
    console.error("❌ Error saving data:", err);
  }

  await AppDataSource.destroy();
}

seed().catch((err) => {
  console.error("❌ Error seeding data:", err);
});
