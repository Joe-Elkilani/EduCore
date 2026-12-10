import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { Auth } from '../../core/services/auth/auth';

@Component({
  imports: [TranslatePipe],
  selector: 'app-welcome',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './welcome.css',
  templateUrl: './welcome.html',
})
export class Welcome {
  protected readonly auth = inject(Auth);
}
