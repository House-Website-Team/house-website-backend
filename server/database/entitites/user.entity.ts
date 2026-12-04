import { Entity, Column, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Users {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({
    type: "varchar",
    nullable: false,
  })
  name!: string;

  @Column({
    type: "varchar",
    nullable: false,
  })
  password!: string;

  @Column({
    type: "varchar",
    unique: true,
    nullable: false,
  })
  email!: string;
}
