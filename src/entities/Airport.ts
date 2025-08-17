import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, Index, JoinColumn } from 'typeorm';
import { City } from './City.js';

@Entity('airports')
export class Airport {
  @PrimaryGeneratedColumn()
  id!: number;

  @Index({ unique: true })
  @Column({ type: 'varchar', length: 4, name: 'icao_code', nullable: true }) 
  icao_code!: string | null; 

  @Index({ unique: true })
  @Column({ type: 'varchar', length: 3, name: 'iata_code' })
  iata_code!: string;

  @Column({ type: 'varchar' }) 
  name!: string;

  @Column({ type: 'varchar' }) 
  type!: string;

  @Column({ type: 'decimal', precision: 9, scale: 6, name: 'latitude_deg' }) 
  latitude_deg!: number;

  @Column({ type: 'decimal', precision: 9, scale: 6, name: 'longitude_deg' }) 
  longitude_deg!: number;

  @Column({ type: 'integer', name: 'elevation_ft', nullable: true })
  elevation_ft!: number | null;

  @Column({ type: 'integer', name: 'city_id', nullable: true })
  city_id!: number | null;

  @ManyToOne(() => City, (city) => city.airports, { 
    onDelete: 'SET NULL', 
    nullable: true,
    eager: true 
  })
  @JoinColumn({ name: 'city_id' })
  city!: City | null;
}