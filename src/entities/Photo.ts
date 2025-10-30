import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn } from "typeorm";
import { User } from "./User";

@Entity()
export class Photo {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  title!: string;

  @Column()
  imageUrl!: string;

  @ManyToOne(() => User)
  user!: User;

  @CreateDateColumn()
  uploadedAt!: Date;
}
