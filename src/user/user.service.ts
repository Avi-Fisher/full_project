import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { User } from "./user.model"

@Injectable()
export class UserService {
    constructor(
        @InjectModel(User)
        private userModel: typeof User
    ) { }

    async createProduct(data: any) {
        console.log(data);
        
        return this.userModel.bulkCreate(data)
    }

    async getAll(): Promise<User[]> {
        return this.userModel.findAll()

    }

    async getInStock() {
        return this.userModel.findAll({
            where: {
                quantity: { [Symbol.for('gt')]: 0 }
            }
        });
    }

    async updateProduct(id: string, data: any) {
        const result = await this.userModel.update(data, {
            where: { id: id }
        })
        return result
    }
}
