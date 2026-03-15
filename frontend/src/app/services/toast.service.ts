import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ToastService {
  message = signal('');
  visible = signal(false);
  private t: any;
  show(msg:string, dur=2800) {
    this.message.set(msg); this.visible.set(true);
    clearTimeout(this.t);
    this.t = setTimeout(()=>this.visible.set(false), dur);
  }
}
