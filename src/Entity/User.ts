import { PrimaryGeneratedColumn,  Column, Entity } from "typeorm";

@Entity()
export class User {
@PrimaryGeneratedColumn()
userId: number;

@Column()
name: string

@Column()
phoneNo: string;

 @Column({
    type: "timestamp",
    default: () => "CURRENT_TIMESTAMP"
  })
  createdAt: Date;

  @Column({
    type: "timestamp",
    default: () => "CURRENT_TIMESTAMP",
    onUpdate: "CURRENT_TIMESTAMP"
  })
  updatedAt: Date;

}