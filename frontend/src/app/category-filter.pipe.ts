import { Pipe, PipeTransform } from '@angular/core';
import { MenuItem } from './models';

@Pipe({
  name: 'categoryFilter',
  standalone: true
})
export class CategoryFilterPipe implements PipeTransform {
  transform(items: MenuItem[], category: string): MenuItem[] {
    return items.filter((item) => item.category === category);
  }
}

