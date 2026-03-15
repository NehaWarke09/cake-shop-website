import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink, Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { ToastService } from '../../services/toast.service';

@Component({
  selector:'app-login', standalone:true,
  imports:[CommonModule,FormsModule,RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  private auth=inject(AuthService); 
  private router=inject(Router);
  private ts=inject(ToastService);

  email='';
  pass='';
  loading=false;
  err='';
  
  submit() {
    if(!this.email || !this.pass){
      this.err = 'Please fill in all fields.';
      return;
    }

    this.loading = true;
    this.err = '';

    this.auth.login(this.email, this.pass).subscribe({
      next: res => {
        this.loading = false;

        // Show toast notification
        this.ts.show(`Welcome, ${res.user.name}! 🎂 Login successful.`);

        // Redirect based on role
        if(res.user.role === 'owner'){
          this.router.navigate(['/owner']);  // Owner dashboard
        } else {
          this.router.navigate(['/']);       // Buyer home
        }
      },
      error: err => {
        this.err = err.error?.error || 'Login failed.';
        this.loading = false;
      }
    });
  }
}
