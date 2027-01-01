import { Injectable, inject } from '@angular/core';
import { BehaviorSubject, Observable, catchError, defer, finalize, of, tap, timer,
  switchMap } from 'rxjs';
import { User } from '../../interfaces/user';
import { UserApiService } from './user-api.service';
import { LoaderService } from './loader.service';
import { ToastService } from './toast.service';

@Injectable({ providedIn: 'root' })
export class UserService {
  private readonly api: UserApiService = inject(UserApiService);
  private readonly loader: LoaderService = inject(LoaderService);
  private readonly toast: ToastService = inject(ToastService);
  private readonly usersSubject = new BehaviorSubject<User[]>([]);

  public setUsers(users: User[]): void {
    this.usersSubject.next(users);
  }

  public getUsers(): Observable<User[]> {
    return this.usersSubject.asObservable();
  }

  public loadUsers(): Observable<User[]> {
    return defer(() => {
      this.loader.showLoader();

      return this.api.getUsers().pipe(
      tap((users) => this.setUsers(users)),
        catchError(() => {
          this.setUsers([]);
          this.toast.showError('Не удалось загрузить пользователей');
          return of([]);
        }),
        finalize(() => this.loader.hideLoader()),
      );
    });
  }
}
