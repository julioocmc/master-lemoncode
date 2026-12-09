import { Component, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import {
  Observable,
  Subject,
  concatMap,
  defer,
  exhaustMap,
  finalize,
  mergeMap,
  switchMap,
  tap,
  timer,
} from 'rxjs';

type Operator = 'concatMap' | 'mergeMap' | 'switchMap' | 'exhaustMap';

@Component({
  selector: 'app-lab2-concurrency',
  imports: [],
  templateUrl: './lab2-concurrency.html',
  styleUrl: './lab2-concurrency.css',
})
export class Lab2Concurrency {
  readonly logs = signal<string[]>([]);

  private t0: number | null = null;

  private readonly counters: Record<Operator, number> = {
    concatMap: 0,
    mergeMap: 0,
    switchMap: 0,
    exhaustMap: 0,
  };

  private readonly clicks: Record<Operator, Subject<number>> = {
    concatMap: new Subject<number>(),
    mergeMap: new Subject<number>(),
    switchMap: new Subject<number>(),
    exhaustMap: new Subject<number>(),
  };

  constructor() {
    this.clicks.concatMap
      .pipe(
        concatMap((id) => this.task('concatMap', id)),
        takeUntilDestroyed(),
      )
      .subscribe();

    this.clicks.mergeMap
      .pipe(
        mergeMap((id) => this.task('mergeMap', id)),
        takeUntilDestroyed(),
      )
      .subscribe();

    this.clicks.switchMap
      .pipe(
        switchMap((id) => this.task('switchMap', id)),
        takeUntilDestroyed(),
      )
      .subscribe();

    this.clicks.exhaustMap
      .pipe(
        exhaustMap((id) => this.task('exhaustMap', id)),
        takeUntilDestroyed(),
      )
      .subscribe();
  }

  click(op: Operator): void {
    const id = ++this.counters[op];
    this.log(op, `clic ${id}`);
    this.clicks[op].next(id);
  }

  clear(): void {
    this.logs.set([]);
    this.t0 = null;
    (Object.keys(this.counters) as Operator[]).forEach((op) => (this.counters[op] = 0));
  }

  private task(op: Operator, id: number): Observable<number> {
    return defer(() => {
      let completed = false;
      this.log(op, `tarea ${id} empieza`);

      return timer(2000).pipe(
        tap(() => {
          completed = true;
          this.log(op, `tarea ${id} termina`);
        }),
        finalize(() => {
          if (!completed) {
            this.log(op, `tarea ${id} cancelada`);
          }
        }),
      );
    });
  }

  private log(op: Operator, message: string): void {
    const now = Date.now();
    this.t0 ??= now;
    const seconds = ((now - this.t0) / 1000).toFixed(1);
    this.logs.update((lines) => [...lines, `[${seconds}s] ${op} · ${message}`]);
  }
}
