import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { AppComponent } from './app.component';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render the DevExtreme widget', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    expect((fixture.nativeElement as HTMLElement).querySelector('.dx-widget')).toBeTruthy();
  });

  it('should show the fetched colors', async () => {
    const fixture = TestBed.createComponent(AppComponent);
    await fixture.whenStable();
    TestBed.inject(HttpTestingController)
      .match(() => true)
      .forEach((request, index) => request.flush({ name: { value: `color ${index}` }, image: { bare: 'data:,' } }));
    await new Promise((resolve) => { setTimeout(resolve); });
    await fixture.whenStable();
    expect((fixture.nativeElement as HTMLElement).querySelectorAll('#cards img').length).toBe(5);
  });
});
