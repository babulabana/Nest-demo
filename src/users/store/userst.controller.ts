import { Controller, Get, Inject, Optional } from '@nestjs/common';
// import { UsersStore } from './store/users.store';
// import { Store } from './store/store';
// import { config } from './store/config';
import { Subject } from 'rxjs';
import { UsersStore } from './users.store';

@Controller('/usersd')
export class UserstController {

constructor(private store : UsersStore){
  console.log("UserstController Controller init");
  
}


  @Get()
  getAllUsers() {
    console.log(this.store);
    return  this.store;
  }

}

