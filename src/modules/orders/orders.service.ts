import { Injectable, BadRequestException } from '@nestjs/common';
import { UsersService } from '../users/users.service.js';
import { ProductsService } from '../products/products.service.js';

export interface Order {
  id: number;
  userId: number;
  productId: number;
  quantity: number;
  totalPrice: number;
}

@Injectable()
export class OrdersService {
  private orders: Order[] = [];

  // DI lintas modul: menggunakan instance service dari modul asal
  constructor(
    private readonly usersService: UsersService,
    private readonly productsService: ProductsService,
  ) {}

  findAll(): Order[] {
    return this.orders;
  }

  findOne(id: number): Order {
    const order = this.orders.find((o) => o.id === id);

    if (!order) {
      throw new BadRequestException(
        `Order dengan id ${id} tidak ditemukan`,
      );
    }

    return order;
  }

  create(userId: number, productId: number, quantity: number): Order {
    const user = this.usersService.findOne(userId);
    const product = this.productsService.findOne(productId);

    if (product.stock < quantity) {
      throw new BadRequestException('Stok produk tidak mencukupi');
    }

    const newOrder: Order = {
      id: this.orders.length + 1,
      userId: user.id,
      productId: product.id,
      quantity,
      totalPrice: product.price * quantity,
    };

    this.orders.push(newOrder);
    return newOrder;
  }
}