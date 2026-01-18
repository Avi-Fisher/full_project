import { Default, Column, DataType, Model, PrimaryKey, Table } from 'sequelize-typescript';


@Table
export class User extends Model {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column({
    type: DataType.UUID,
  })
  declare id: string;


  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  name: string;

  @Column({
    type: DataType.STRING,
    allowNull: false
  })
  type: string;

  @Column({
    type: DataType.INTEGER,
    // allowNull: false,
    validate: {
      min: 0,
    },
  })
  quantity: number

  @Column({
    type: DataType.DECIMAL,
    // AllowNull: false,
    validate: {
      gt: 0
    }
  })
  pricePerUnit: number;


  @Column({
    type: DataType.BOOLEAN,
    defaultValue: false, 
  })
  hasImage: boolean;
}

