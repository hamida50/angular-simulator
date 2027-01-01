
import { Component, OnInit, inject } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { UserService } from '../../services/user.service';
import { LoaderService } from '../../services/loader.service';
@Component({
  selector: 'app-users-page',
  standalone: true,
  imports: [AsyncPipe],
  templateUrl: './users-page.component.html',
  styleUrl: './users-page.component.scss',
})
export class UsersPageComponent implements OnInit {

  private readonly userService = inject(UserService);
  private readonly loader = inject(LoaderService);
  public readonly isLoading$ = this.loader.isLoading$;
  public readonly users$ = this.userService.getUsers();

  public ngOnInit(): void {
    this.userService.loadUsers().subscribe();

  }
public reloadUsers(): void {
  this.userService.loadUsers().subscribe();
   }
}
