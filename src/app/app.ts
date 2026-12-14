import { ChangeDetectionStrategy, Component } from '@angular/core';
import { LayoutComponent } from './layout/layout.component';

@Component({
  selector: 'b-root',
  imports: [LayoutComponent],
  templateUrl: './app.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {}
