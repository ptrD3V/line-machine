import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'b-loading',
  styleUrl: './loading.component.scss',
  templateUrl: './loading.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoadingComponent {}
