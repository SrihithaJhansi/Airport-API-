import { Entity, PrimaryGeneratedColumn, Column, OneToMany, Index } from 'typeorm';
import { City } from './City.js';

@Entity('countries')
export class Country {
  @PrimaryGeneratedColumn()
  id!: number;

  @Index({ unique: true })
  @Column({ type: 'text' })
  name!: string;

  @Column({ type: 'text', name: 'country_code_two', length: 2 })
  country_code_two!: string;

  @Column({ type: 'text', name: 'country_code_three', length: 3 })
  country_code_three!: string;

  @Column({ type: 'integer', name: 'mobile_code' })
  mobile_code!: number;

  @Column({ type: 'integer', name: 'continent_id' })
  continent_id!: number;

  @OneToMany(() => City, (city) => city.country)
  cities!: City[];
}