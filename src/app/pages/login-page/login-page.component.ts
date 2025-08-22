import {Component, inject} from '@angular/core';
import {FormControl, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {AuthService} from '../../auth/auth.service';
import {from, map} from 'rxjs';
import {Router} from '@angular/router';

@Component({
  selector: 'app-login-page',
  imports: [ReactiveFormsModule],
  templateUrl: './login-page.component.html',
  styleUrl: './login-page.component.scss'
})
export class LoginPageComponent {
  authService = inject(AuthService);
  router = inject(Router);


  form = new FormGroup({
    username: new FormControl(null, Validators.required),
    password: new FormControl(null, Validators.required),
  })

  // constructor() {
  //   from([1,2,3,4,5,6,7,8,9])
  //     .pipe(
  //       map(val => {
  //         return val * 2
  //       })
  //     )
  //     .subscribe(val => {
  //       console.log(val);
  //     })
  //
  // }

  onSubmit() {
    if (this.form.valid) {
      // @ts-ignore
      this.authService.login(this.form.value)
        .subscribe(res => {
          void this.router.navigate([''])
          console.log(res);
        });
    }
  }
}
