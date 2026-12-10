import { Component, inject } from '@angular/core';
import { Layout } from '../../../core/services/layout/layout';
import { RouterLink, RouterOutlet } from '@angular/router';
import { Sidebar } from '../../sidebar/sidebar/sidebar';
import { Navbar } from '../../navbar/navbar/navbar';

@Component({
  imports: [RouterOutlet, Sidebar, Navbar],
  selector: 'app-shell',
  styleUrl: './shell.css',
  templateUrl: './shell.html',
})
export class Shell {
  protected readonly layout = inject(Layout);
}
