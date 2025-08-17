import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany, JoinColumn, Index } from 'typeorm';
import { Country } from './Country.js';
import { Airport } from './Airport.js';

@Entity('cities')
export class City {
  @PrimaryGeneratedColumn()
  id!: number;

  @Index()
  @Column({ type: 'varchar', length: 255 }) // Changed from text to varchar with length
  name!: string;

  @Column({ type: 'integer', name: 'country_id', nullable: true })
  country_id!: number | null;

  @Column({ type: 'decimal', precision: 9, scale: 6 }) // Better precision than real
  lat!: number;

  @Column({ type: 'decimal', precision: 9, scale: 6 }) // Better precision than real
  long!: number;

  @Column({ type: 'boolean', name: 'is_active', default: true })
  is_active!: boolean;

  @ManyToOne(() => Country, (country) => country.cities, { 
    onDelete: 'SET NULL',
    nullable: true,
    eager: true 
  })
  @JoinColumn({ name: 'country_id' })
  country!: Country | null;

  @OneToMany(() => Airport, (airport) => airport.city, {
    cascade: true, 
    onDelete: 'CASCADE' 
  })
  airports!: Airport[];
}