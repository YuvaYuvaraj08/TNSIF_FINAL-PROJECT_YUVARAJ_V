import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, tap } from 'rxjs/operators';
import { throwError, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  // Base API URL
  // Use relative path so Angular dev proxy (proxy.conf.json) can forward requests to backend and avoid CORS in dev
  API: string = 'http://localhost:8080/users';

  constructor(private http: HttpClient) {}

  /**
   * Registers a new User.
   * @param UserData - The User data to register.
   */
  public registerUser(UserData: any): Observable<any> {
    const url = `${this.API}/users`;
    return this.http.post(url, UserData).pipe(
      tap(() => console.log('[UserService] POST', url)),
      catchError((err: any) => {
        console.error('[UserService] error registering user', { status: err?.status ?? 'NO_RESPONSE', message: err?.message ?? err, url });
        return throwError(() => err);
      })
    );
  }

  /**
   * Fetches all Users from the backend with logging and error handling.
   */
  public getUsers() {
    const url = `${this.API}/users`;
    return this.http.get(url).pipe(
      tap(() => console.log('[UserService] GET', url)),
      catchError((err: any) => {
        console.error('[UserService] error fetching users', {
          status: err?.status ?? 'NO_RESPONSE',
          message: err?.message ?? err,
          url
        });
        return throwError(() => err);
      })
    );
  }

  /**
   * Deletes a User by ID.
   * @param UserId - The ID of the User to delete.
   */
  public deleteUser(UserId: number): Observable<any> {
    const url = `${this.API}/users/${UserId}`;
    return this.http.delete(url).pipe(
      tap(() => console.log('[UserService] DELETE', url)),
      catchError((err: any) => {
        console.error('[UserService] error deleting user', { status: err?.status ?? 'NO_RESPONSE', message: err?.message ?? err, url });
        return throwError(() => err);
      })
    );
  }

  /**
   * Updates a User's details.
   * @param User - The updated User data.
   */
  public updateUser(User: any): Observable<any> {
    if (!User?.id) {
      throw new Error('User ID is required to update user data.');
    }
    const url = `${this.API}/users/${User.id}`;
    const options = {
      headers: { 'Content-Type': 'application/json' },
      withCredentials: true
    };

    console.log('[UserService] PUT payload', url, User, 'options:', options);

    return this.http.put(url, User, options).pipe(
      tap(() => console.log('[UserService] PUT', url)),
      catchError((err: any) => {
        // Log full error for debugging: status, error body, headers
        console.error('[UserService] error updating user', {
          status: err?.status ?? 'NO_RESPONSE',
          statusText: err?.statusText ?? null,
          errorBody: err?.error ?? err,
          url
        });
        return throwError(() => err);
      })
    );
  }
}
