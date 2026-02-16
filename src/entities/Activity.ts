import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from "typeorm";

@Entity()
export class Activity {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ unique: true })
  stravaId!: string;

  @Column()
  name!: string;

  @Column("float")
  distance!: number; // in meters

  @Column()
  movingTime!: number; // in seconds

  @Column()
  elapsedTime!: number; // in seconds

  @Column()
  type!: string;

  @Column()
  startDate!: Date;

  @Column("float", { nullable: true })
  averageSpeed?: number;

  @Column("float", { nullable: true })
  maxSpeed?: number;

  @Column("float", { nullable: true })
  kilocalories?: number;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}
