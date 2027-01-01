import { Component } from '@angular/core';

interface City {
  id: number;
  name: string;
}

@Component({
  selector: 'app-city-select',
  standalone: true,
  template: `
    <h2>Выбор города</h2>
    <select (change)="onCityChange($event)">
      <option value="">-- Выберите город --</option>
      @for (city of cities; track city.id) {
        <option [value]="city.id">{{ city.name }}</option>
      }
    </select>

    @if (selectedCity) {
      <p>Вы выбрали: {{ selectedCity.name }}</p>
    } @else {
      <p>Город не выбран</p>
    }
  `,
})
export class CitySelectComponent {
  public readonly cities: City[] = [
    { id: 1, name: 'Алматы' },
    { id: 2, name: 'Астана' },
    { id: 3, name: 'Каир' },
  ];

  public selectedCity: City | null = null;

  public onCityChange(event: Event): void {
    const value: string = (event.target as HTMLSelectElement).value;
    this.selectedCity = this.cities.find((city) => city.id === Number(value)) ?? null;
    console.log(value);
  }
}
