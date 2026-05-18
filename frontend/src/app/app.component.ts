import { CommonModule, CurrencyPipe } from '@angular/common';
import { Component, OnInit, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatBadgeModule } from '@angular/material/badge';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatListModule } from '@angular/material/list';
import { MatDividerModule } from '@angular/material/divider';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { CartItem, MenuItem, RestaurantOrder } from './models';
import { RestaurantApiService } from './restaurant-api.service';
import { AuthService } from './auth/auth.service';
import { AuthComponent } from './auth/auth.component';

type AppView = 'menu' | 'cart' | 'checkout' | 'confirmation';

interface MenuCard {
  item: MenuItem;
  photo: string;
  badge: string;
}

interface ToppingOption {
  name: string;
  price: number;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    CurrencyPipe,
    FormsModule,
    AuthComponent,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatChipsModule,
    MatBadgeModule,
    MatProgressBarModule,
    MatListModule,
    MatDividerModule,
    MatFormFieldModule,
    MatInputModule
  ],
  templateUrl: './app-material.component.html',
  styleUrl: './app-material.component.css'
})
export class AppComponent implements OnInit {
  readonly favoriteToppings: ToppingOption[] = [
    { name: 'sour cream', price: 1 },
    { name: 'guacamole', price: 3 },
    { name: 'jalapeños', price: 1.5 },
    { name: 'onions', price: 0.75 },
    { name: 'cheese', price: 2 }
  ];
  readonly menuItems = signal<MenuItem[]>([]);
  readonly cart = signal<CartItem[]>([]);
  readonly orders = signal<RestaurantOrder[]>([]);
  readonly loading = signal(true);
  readonly message = signal('');
  readonly view = signal<AppView>('menu');
  readonly selectedItem = signal<MenuItem | null>(null);
  readonly selectedToppings = signal<string[]>([]);
  readonly lastOrder = signal<RestaurantOrder | null>(null);

  customerName = '';
  phone = '';
  email = '';
  cardNumber = '';
  cardName = '';
  expiry = '';
  cateringDate = '';
  readonly customizationNote = signal('');

  readonly subtotal = computed(() => {
    return this.cart().reduce((sum, item) => sum + item.price * item.quantity, 0);
  });

  readonly tax = computed(() => {
    return this.subtotal() * 0.0825;
  });

  readonly total = computed(() => {
    return this.subtotal() + this.tax();
  });

  readonly itemCount = computed(() => {
    return this.cart().reduce((sum, item) => sum + item.quantity, 0);
  });

  readonly selectedBasePrice = computed(() => {
    return this.selectedItem()?.price ?? 0;
  });

  readonly selectedToppingsPrice = computed(() => {
    return this.selectedToppings().reduce((sum, topping) => sum + this.toppingPrice(topping), 0);
  });

  readonly customizationPrice = computed(() => {
    return this.customizationNote().trim() ? 2 : 0;
  });

  readonly customizedUnitPrice = computed(() => {
    return Math.min(50, this.selectedBasePrice() + this.selectedToppingsPrice() + this.customizationPrice());
  });

  readonly menuCards = computed<MenuCard[]>(() => {
    return this.menuItems().map((item, index) => ({
      item,
      photo: this.photoFor(index),
      badge: this.badgeFor(index)
    }));
  });

  constructor(
    private readonly api: RestaurantApiService,
    public readonly authService: AuthService
  ) {}

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.loading.set(true);
    this.api.getMenuItems().subscribe({
      next: (items) => {
        this.menuItems.set(items.filter((item) => item.available));
        this.loading.set(false);
      },
      error: () => {
        this.message.set('Start MongoDB and the backend, then refresh the catering menu.');
        this.loading.set(false);
      }
    });

    this.api.getOrders().subscribe({
      next: (orders) => this.orders.set(orders.slice().reverse()),
      error: () => this.orders.set([])
    });
  }

  openOptions(item: MenuItem): void {
    this.selectedItem.set(item);
    this.selectedToppings.set(['guacamole', 'onions']);
    this.customizationNote.set('');
    this.message.set('');
  }

  closeOptions(): void {
    this.selectedItem.set(null);
  }

  toggleTopping(topping: string): void {
    if (this.selectedToppings().includes(topping)) {
      this.selectedToppings.update((toppings) => toppings.filter((current) => current !== topping));
      return;
    }

    this.selectedToppings.update((toppings) => [...toppings, topping]);
  }

  addToCart(): void {
    const item = this.selectedItem();
    if (!item) {
      return;
    }

    const cartItem: CartItem = {
      ...item,
      price: this.customizedUnitPrice(),
      cartId: crypto.randomUUID(),
      quantity: 1,
      toppings: this.selectedToppings(),
      preferences: [
        this.selectedToppings().length ? `Favorite toppings: ${this.selectedToppings().join(', ')}` : 'No toppings selected',
        this.customizationNote().trim() ? `Note: ${this.customizationNote().trim()}` : ''
      ].filter(Boolean).join(' | ')
    };

    this.cart.update((items) => [...items, cartItem]);
    this.closeOptions();
    this.view.set('cart');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  increment(item: CartItem): void {
    this.cart.update((items) =>
      items.map((cartItem) =>
        cartItem.cartId === item.cartId ? { ...cartItem, quantity: cartItem.quantity + 1 } : cartItem
      )
    );
  }

  decrement(item: CartItem): void {
    if (item.quantity === 1) {
      this.removeFromCart(item);
      return;
    }

    this.cart.update((items) =>
      items.map((cartItem) =>
        cartItem.cartId === item.cartId ? { ...cartItem, quantity: cartItem.quantity - 1 } : cartItem
      )
    );
  }

  removeFromCart(item: CartItem): void {
    this.cart.update((items) => items.filter((cartItem) => cartItem.cartId !== item.cartId));
  }

  goToMenu(): void {
    this.view.set('menu');
    this.closeOptions();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  goToCart(): void {
    if (this.cart().length === 0) {
      this.message.set('Select a catering package before opening your cart.');
      this.view.set('menu');
      return;
    }

    this.message.set('');
    this.view.set('cart');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  goToCheckout(): void {
    if (this.cart().length === 0) {
      this.message.set('Add at least one catering package before checkout.');
      this.view.set('menu');
      return;
    }

    this.message.set('');
    this.view.set('checkout');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  submitOrder(): void {
    if (!this.customerName.trim() || !this.phone.trim() || !this.email.trim() || this.cart().length === 0) {
      this.message.set('Complete your contact and payment details before placing the order.');
      return;
    }

    const order: RestaurantOrder = {
      customerName: this.customerName.trim(),
      phone: `${this.phone.trim()} | ${this.email.trim()} | Catering date: ${this.cateringDate || 'TBD'}`,
      items: this.cart().map((item) => ({
        menuItemId: item.id ?? '',
        name: item.name,
        quantity: item.quantity,
        price: item.price,
        toppings: item.toppings,
        preferences: item.preferences
      }))
    };

    this.api.createOrder(order).subscribe({
      next: (createdOrder) => {
        this.lastOrder.set(createdOrder);
        this.customerName = '';
        this.phone = '';
        this.email = '';
        this.cardNumber = '';
        this.cardName = '';
        this.expiry = '';
        this.cateringDate = '';
        this.customizationNote.set('');
        this.cart.set([]);
        this.message.set('');
        this.view.set('confirmation');
        this.loadData();
      },
      error: () => this.message.set('Order failed. Please check the backend and try again.')
    });
  }

  startAnotherOrder(): void {
    this.lastOrder.set(null);
    this.goToMenu();
  }

  selectedPhoto(): string {
    const item = this.selectedItem();
    const index = item ? this.menuItems().findIndex((menuItem) => menuItem.id === item.id) : 0;
    return this.photoFor(Math.max(index, 0));
  }

  private photoFor(index: number): string {
    const photos = [
      'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=1100&q=85',
      'https://images.unsplash.com/photo-1613514785940-daed07799d9b?auto=format&fit=crop&w=1100&q=85',
      'https://images.unsplash.com/photo-1599974579688-8dbdd335c77f?auto=format&fit=crop&w=1100&q=85',
      'https://images.unsplash.com/photo-1534352956036-cd81e27dd615?auto=format&fit=crop&w=1100&q=85',
      'https://images.unsplash.com/photo-1552332386-f8dd00dc2f85?auto=format&fit=crop&w=1100&q=85',
      'https://images.unsplash.com/photo-1511690078903-71dc5a49f5e3?auto=format&fit=crop&w=1100&q=85',
      'https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?auto=format&fit=crop&w=1100&q=85',
      'https://images.unsplash.com/photo-1624371414361-e670edf4898d?auto=format&fit=crop&w=1100&q=85',
      'https://images.unsplash.com/photo-1615870216519-2f9fa575fa5c?auto=format&fit=crop&w=1100&q=85',
      'https://images.unsplash.com/photo-1562059390-a761a084768e?auto=format&fit=crop&w=1100&q=85',
      'https://images.unsplash.com/photo-1618040996337-56904b7850b9?auto=format&fit=crop&w=1100&q=85',
      'https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=1100&q=85'
    ];

    return photos[index % photos.length];
  }

  private badgeFor(index: number): string {
    return ['Best seller', 'Chef favorite', 'Premium', 'Family style', 'Hot tray', 'Vegetarian', 'Party pick', 'Dessert', 'New', 'Fresh catch', 'Signature', 'Top rated'][index % 12];
  }

  toppingPrice(topping: string): number {
    return this.favoriteToppings.find((option) => option.name === topping)?.price ?? 0;
  }

  logout(): void {
    this.authService.logout();
    this.cart.set([]);
    this.view.set('menu');
  }
}
