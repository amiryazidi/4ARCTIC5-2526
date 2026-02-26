import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-form-user',
  templateUrl: './form-user.component.html',
  styleUrl: './form-user.component.css'
})
export class FormUserComponent {


  us = new FormControl('',Validators.required)
  password = new FormControl('',Validators.required)

  formUser = new FormGroup({
    username : new FormControl('',[Validators.required, Validators.minLength(5)]),
    password : new FormControl('',[Validators.required,Validators.pattern('^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[@$!%*?&])[A-Za-z\\d@$!%*?&]{8,}$')]),
    email : new FormControl('',[Validators.required, Validators.email]),
    address : new FormControl('',Validators.required),
    telephone : new FormControl('',[Validators.required, Validators.pattern('^\\d{8}$')]),
    cin : new FormControl('',Validators.required)
  })

  save(){
    console.log(this.us);
  }
  get f(){
    return this.formUser.controls;
  }
}
