import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({
    type: 'varchar',
    length: 225,
    nullable: false,
  })
  firstName!: string;

  @Column({
    type: 'varchar',
    length: 225,
    nullable: true,
  })
  lastName?: string;

  @Column({
    type: 'date',
    nullable: true,
  })
  birthOfDate?: string;

  @Column({
    type: 'varchar',
    length: 100,
    nullable: true,
  })
  gender?: string;

  @Column({
    type: 'varchar',
    length: 100,
    nullable: false,
    unique: true,
  })
  email!: string;

  @Column({
    type: 'varchar',
    length: 225,
    nullable: false,
  })
  password!: string;

  @CreateDateColumn()
  createdDate?: Date;

  @UpdateDateColumn()
  updatedDate?: Date;
}
