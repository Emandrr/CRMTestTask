import {
  Component,
  ElementRef,
  HostListener,
  input,
  output,
  viewChild,
} from '@angular/core';

@Component({
  selector: 'app-modal',
  standalone: true,
  templateUrl: './modal.component.html',
  styleUrl: './modal.component.scss',
})
export class ModalComponent {
  readonly title = input.required<string>();
  readonly subtitle = input<string>();
  readonly size = input<'md' | 'sm'>('md');
  readonly closeOnBackdrop = input(true);

  readonly closed = output<void>();

  private readonly dialogRef = viewChild.required<ElementRef<HTMLDivElement>>('dialog');

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.closed.emit();
  }

  onBackdropClick(event: MouseEvent): void {
    if (!this.closeOnBackdrop()) {
      return;
    }
    if (event.target === event.currentTarget) {
      this.closed.emit();
    }
  }

  focusDialog(): void {
    queueMicrotask(() => this.dialogRef().nativeElement.focus());
  }
}
