import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { Layout } from '../../core/services/layout/layout';
import { Auth } from '../../core/services/auth/auth';
import { NAV_ITEMS } from '../../core/layout/nav-items';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, RouterLinkActive, TranslatePipe],
  selector: 'app-sidebar',
  styleUrl: './sidebar.css',
  templateUrl: './sidebar.html',
})
export class Sidebar {
  protected readonly layout = inject(Layout);
  private readonly auth = inject(Auth);

  private readonly visible = computed(() =>
    NAV_ITEMS.filter((item) => item.roles.includes(this.auth.role())),
  );
  protected readonly mainItems = computed(() => this.visible().filter((i) => !i.footer));
  protected readonly footerItems = computed(() => this.visible().filter((i) => i.footer));

  protected readonly asideClass = computed(() => {
    const drawer = this.layout.mobileOpen()
      ? 'translate-x-0'
      : '-translate-x-full rtl:translate-x-full';
    const width = this.layout.collapsed() ? 'md:w-19' : 'md:w-64';
    return `${drawer} ${width}`;
  });

  protected readonly logoClass = computed(() =>
    this.layout.collapsed() ? 'md:justify-center' : '',
  );

  protected readonly labelClass = computed(() => (this.layout.collapsed() ? 'md:hidden' : ''));
}
