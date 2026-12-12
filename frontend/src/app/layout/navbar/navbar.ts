import { ChangeDetectionStrategy, Component, computed, ElementRef, inject, isDevMode, viewChild } from '@angular/core';
import { Router } from '@angular/router';
import { Language } from '../../core/services/i18n/language';
import { TranslatePipe } from '@ngx-translate/core';
import { Layout } from '../../core/services/layout/layout';
import { Auth } from '../../core/services/auth/auth';
import { USER_ROLES, UserRole } from '../../core/interfaces/user/user';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [TranslatePipe],
  selector: 'app-navbar',
  styleUrl: './navbar.css',
  templateUrl: './navbar.html',
})
export class Navbar {
  protected readonly layout = inject(Layout);
  protected readonly auth = inject(Auth);
  protected readonly language = inject(Language);
  private readonly router = inject(Router);

  private readonly searchInput = viewChild<ElementRef<HTMLInputElement>>('searchInput');

  protected readonly showDevTools = isDevMode();
  protected readonly roles = USER_ROLES;

  protected readonly initials = computed(() =>
    this.auth
      .user()
      .fullName.split(' ')
      .map((w) => w[0])
      .slice(0, 2)
      .join(''),
  );

  protected onKeydown(event: KeyboardEvent): void {
    if (event.ctrlKey && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      this.searchInput()?.nativeElement.focus();
    }
  }

  protected onRoleChange(event: Event): void {
    this.auth.devSwitchRole((event.target as HTMLSelectElement).value as UserRole);
    void this.router
      .navigateByUrl('/welcome', { skipLocationChange: true })
      .then(() => this.router.navigateByUrl('/'));
  }

  protected onCenterChange(event: Event): void {
    this.auth.setActiveCenter((event.target as HTMLSelectElement).value);
  }
}
