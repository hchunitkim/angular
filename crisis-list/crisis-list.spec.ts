import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CrisisList } from './crisis-list';

describe('CrisisList', () => {
  let component: CrisisList;
  let fixture: ComponentFixture<CrisisList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CrisisList]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CrisisList);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
