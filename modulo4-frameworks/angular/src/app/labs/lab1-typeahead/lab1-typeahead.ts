import { AsyncPipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import {
  Observable,
  catchError,
  debounceTime,
  distinctUntilChanged,
  filter,
  map,
  of,
  switchMap,
  tap,
} from 'rxjs';

interface Repo {
  id: number;
  full_name: string;
  html_url: string;
  stargazers_count: number;
}

interface SearchResponse {
  items: Repo[];
}

@Component({
  selector: 'app-lab1-typeahead',
  imports: [ReactiveFormsModule, AsyncPipe],
  templateUrl: './lab1-typeahead.html',
  styleUrl: './lab1-typeahead.css',
})
export class Lab1Typeahead {
  private readonly http = inject(HttpClient);

  readonly searchControl = new FormControl('', { nonNullable: true });
  readonly loading = signal(false);

  readonly results$: Observable<Repo[]> = this.searchControl.valueChanges.pipe(
    map((term) => term.trim()),
    filter((term) => term.length >= 3),
    debounceTime(300),
    distinctUntilChanged(),
    tap(() => this.loading.set(true)),
    switchMap((term) =>
      this.http
        .get<SearchResponse>('https://api.github.com/search/repositories', {
          params: { q: term, per_page: 10 },
        })
        .pipe(
          map((response) => response.items),
          catchError(() => of([] as Repo[])),
        ),
    ),
    tap(() => this.loading.set(false)),
  );
}
