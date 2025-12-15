import { computed, Injectable, signal } from '@angular/core';
import { HeatLevel, Product, ProductType } from '../types/product';

export enum SortDirection {
  NEW = "sort-new",
  PRICE_ASC = "sort-price-asc",
  PRICE_DESC = "sort-price-desc",
  RATING = "sort-rating",
}

const SortFunctionByDirection = new Map<SortDirection, (a: Product, b: Product) => number>([
  [SortDirection.NEW, (a, b) => 0],
  [SortDirection.PRICE_ASC, (a, b) => a.price.value - b.price.value],
  [SortDirection.PRICE_DESC, (a, b) => b.price.value - a.price.value],
  [SortDirection.RATING, (a, b) => b.rating - a.rating],
]);

@Injectable({
  providedIn: 'root',
})
export class CatalogData {
  static DEFAULT_SORT_DIRECTION = SortDirection.NEW

  #data: Product[] = [
    {
      id: "01",
      name: "Ghost Pepper Powder",
      price: {
        value: 6.66,
        currency: "USD",
      },
      description: "A lingering heat that will haunt you",
      image: "/products/pepper-01.png",
      rating: 5,
      heatLevel: HeatLevel.HIGHER,
      type: ProductType.SPICE,
    },
    {
      id: "02",
      name: "Mango Habanero Mercy Sauce",
      price: {
        value: 8.5,
        currency: "USD",
      },
      description: "Lures you in with sweetness, then bites",
      image: "/products/pepper-02.png",
      rating: 8,
      heatLevel: HeatLevel.MEDIUM,
      type: ProductType.SAUCE,
    },
    {
      id: "03",
      name: "Trinidad Scorpion Venom",
      price: {
        value: 12.99,
        currency: "EUR",
      },
      description: "A blistering sting you won't forget",
      image: "/products/pepper-03.png",
      rating: 7,
      heatLevel: HeatLevel.HIGH,
      type: ProductType.CHILLY,
    },
    {
      id: "04",
      name: "The Abyss - Pure Evil Extract",
      price: {
        value: 25.00,
        currency: "GBP",
      },
      description: "One drop is a crime. Use with caution",
      image: "/products/pepper-04.png",
      rating: 3,
      heatLevel: HeatLevel.HIGH,
      type: ProductType.EXTRACT,
    },
    {
      id: "05",
      name: `"Why Did I Do This?" Hot Salt`,
      price: {
        value: 16.333333331,
        currency: "EUR",
      },
      description: "A salty, crunchy path to pure regret",
      image: "/products/pepper-05.png",
      rating: 9,
      heatLevel: HeatLevel.LOWEST,
      type: ProductType.BLEND,
    },
    {
      id: "06",
      name: "Carolina Reaper Inferno Flakes",
      price: {
        value: 9.99,
        currency: "USD",
      },
      description: "Crumble your way into chaos",
      image: "/products/pepper-06.png",
      rating: 6,
      heatLevel: HeatLevel.HIGHER,
      type: ProductType.SPICE,
    },
    {
      id: "07",
      name: "Smoky Chipotle Temptation",
      price: {
        value: 7.25,
        currency: "USD",
      },
      description: "Deep smoke, gentle burn, endless flavor",
      image: "/products/pepper-07.png",
      rating: 8,
      heatLevel: HeatLevel.LOWEST,
      type: ProductType.SAUCE,
    },
    {
      id: "08",
      name: "Dragon's Breath Chili Oil",
      price: {
        value: 11.50,
        currency: "USD",
      },
      description: "Liquid fire that elevates everything",
      image: "/products/pepper-08.png",
      rating: 7,
      heatLevel: HeatLevel.MEDIUM,
      type: ProductType.EXTRACT,
    },
    {
      id: "09",
      name: "Jalapeño Paradise Pickles",
      price: {
        value: 5.99,
        currency: "USD",
      },
      description: "Crisp, tangy, with just enough kick",
      image: "/products/pepper-09.png",
      rating: 9,
      heatLevel: HeatLevel.LOWEST,
      type: ProductType.CHILLY,
    },
    {
      id: "10",
      name: "Apocalypse Blend Seasoning",
      price: {
        value: 13.75,
        currency: "USD",
      },
      description: "When ordinary spices aren't enough",
      image: "/products/pepper-10.png",
      rating: 6,
      heatLevel: HeatLevel.HIGH,
      type: ProductType.BLEND,
    },
    {
      id: "11",
      name: "Serrano Sunrise Hot Sauce",
      price: {
        value: 8.99,
        currency: "USD",
      },
      description: "Bright, zesty, and dangerously drinkable",
      image: "/products/pepper-11.png",
      rating: 8,
      heatLevel: HeatLevel.MEDIUM,
      type: ProductType.SAUCE,
    },
    {
      id: "12",
      name: "Hell's Kitchen Pepper Medley",
      price: {
        value: 14.99,
        currency: "USD",
      },
      description: "A symphony of heat in every pinch",
      image: "/products/pepper-12.png",
      rating: 7,
      heatLevel: HeatLevel.HIGH,
      type: ProductType.BLEND,
    },

  ]

  sortDirection = signal(CatalogData.DEFAULT_SORT_DIRECTION)

  selectedHeatLevels = signal<HeatLevel[]>([]);

  selectedProductTypes = signal<ProductType[]>([]);

  searchedText = signal("");

  filteredData = computed(() => {
    const totalHeatLevels = Object.keys(HeatLevel).length;
    const totalProductTypes = Object.keys(ProductType).length;

    const searchedText = this.searchedText().trim().toLowerCase();

    const filteredList = [...this.#data]
      // Filter by text
      .filter((p) => {
        if (searchedText.length === 0) {
          return true;
        }

        return (
          p.id.toLowerCase().includes(searchedText) ||
          p.name.toLowerCase().includes(searchedText) ||
          p.description.toLowerCase().includes(searchedText) ||
          p.image.toLowerCase().includes(searchedText) ||
          p.price.currency.toLowerCase().includes(searchedText) ||
          String(p.price.value).toLowerCase().includes(searchedText) ||
          String(p.rating).toLowerCase().includes(searchedText) ||
          p.heatLevel.toLowerCase().includes(searchedText) ||
          p.type.toLowerCase().includes(searchedText)
        );
      })
      // Filter by type
      .filter((p) => {
        if (this.selectedProductTypes().length === 0 || this.selectedProductTypes().length === totalProductTypes) {
          return true;
        }

        return this.selectedProductTypes().includes(p.type);
      })
      // Filter by heat level
      .filter((p) => {
        if (this.selectedHeatLevels().length === 0 || this.selectedHeatLevels().length === totalHeatLevels) {
          return true;
        }

        return this.selectedHeatLevels().includes(p.heatLevel);
      });

    filteredList.sort(SortFunctionByDirection.get(this.sortDirection())!);

    return filteredList;
  })

  toggleHeatLevel(heatLevel: HeatLevel) {
    if (this.selectedHeatLevels().includes(heatLevel)) {
      this.selectedHeatLevels.update((levels) => levels.filter((level) => level !== heatLevel));
      return;
    }

    this.selectedHeatLevels.update((levels) => [...levels, heatLevel]);
  }

  toggleSelectedProductType(productType: ProductType) {
    if (this.selectedProductTypes().includes(productType)) {
      this.selectedProductTypes.update((types) => types.filter((type) => type !== productType));
      return;
    }

    this.selectedProductTypes.update((types) => [...types, productType]);
  }
}
