import { Component, signal } from '@angular/core';
import { DxLoadPanelModule, DxPaginationModule } from 'devextreme-angular';
import { firstValueFrom } from 'rxjs';
import { ColorService, Color } from './app.service';

@Component({
  selector: 'app-root',
  imports: [DxLoadPanelModule, DxPaginationModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
  providers: [ColorService],
})
export class AppComponent {
  loadPanelVisible = signal(false);

  total = 100;

  colors: Map<string, Color> = new Map();

  hexCodes: string[] = [];

  visibleCards = signal<Color[]>([]);

  pageIndex = signal(3);

  pageSize = signal(5);

  constructor(private readonly colorService: ColorService) {}

  ngOnInit(): void {
    this.generateHexCodes();
    void this.fetchColorsForPage();
  }

  generateHexCodes(): void {
    for (let i = 0; i < this.total; i++) {
      this.hexCodes.push(this.colorService.getRandomPastelColor());
    }
  }

  async fetchColorsForPage(): Promise<void> {
    const startIndex = (this.pageIndex() - 1) * this.pageSize();
    const endIndex = this.pageIndex() * this.pageSize();
    const hexSubset = this.hexCodes.slice(startIndex, endIndex);

    const promises: Promise<Color>[] = hexSubset.map((hex) => {
      if (this.colors.has(hex)) {
        return Promise.resolve(this.colors.get(hex)!);
      } else {
        return firstValueFrom(this.colorService.fetchColorData(hex)).then((data) => {
          const colorData: Color = data;
          this.colors.set(hex, colorData);
          return colorData;
        });
      }
    });

    this.loadPanelVisible.set(true);
    try {
      const fetchedColors = await Promise.all(promises);
      this.visibleCards.set(fetchedColors);
    } catch (error) {
      console.error('Error fetching colors:', error);
    } finally {
      this.loadPanelVisible.set(false);
    }
  }

  onPageIndexChange(val: number): void {
    this.pageIndex.set(val);
    void this.fetchColorsForPage();
  }

  onPageSizeChange(val: number): void {
    this.pageSize.set(val);
    void this.fetchColorsForPage();
  }
}
