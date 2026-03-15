import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink, Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { ToastService } from '../../services/toast.service';

@Component({
  selector:'app-register', standalone:true,
  imports:[CommonModule,FormsModule,RouterLink],
 templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {
  private auth=inject(AuthService);
  private router=inject(Router); 
  private ts=inject(ToastService);
  name=''; 
  email=''; 
  pass=''; 
  confirm=''; 
  loading=false; 
  err='';
  
  submit() {
    // Basic validation
    if(!this.name){ this.err='Name is required.'; return; }
    if(!this.email){ this.err='Email is required.'; return; }
    if(!this.pass || this.pass.length < 6){ this.err='Password must be at least 6 characters.'; return; }
    if(this.pass !== this.confirm){ this.err='Passwords do not match.'; return; }

    this.loading = true;
    this.err = '';

    this.auth.register(this.name, this.email, this.pass).subscribe({
      next: res => {
        this.loading = false;
        // Show success toast
        this.ts.show('Registration successful! 🎉 Please login.');

        // Navigate to login page
        this.router.navigate(['/login']);
      },
      error: err => {
        this.err = err.error?.error || 'Registration failed.';
        this.loading = false;
      }
    });
  }
}
