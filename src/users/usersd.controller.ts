import { Controller, Get, Inject, Optional } from '@nestjs/common';
import { UsersStore } from './store/users.store';
import { Store } from './store/store';
import { config } from './store/config';
import { Subject } from 'rxjs';

@Controller('/usersd')
export class UsersdController {
//   constructor(@Optional() private store: UsersStore) {console.log(this.store);}
//  constructor( private store: Store) {console.log(this.store);}
//  constructor(@Inject("STORE") private store: UsersStore) {console.log(this.store);}

 //value provider 
//  constructor(@Inject(config) private store: Record<string, any>) {console.log(this.store);}

//factory provider
//  constructor(@Inject('EVENT_STORE') private eventbus: Subject<any>) {console.log(this.eventbus);}
//  constructor(@Inject('DATABASE_CONNECTION') private  connection:any ) {console.log(connection);}

// injection scope  default, request, transient

constructor(private store : UsersStore){
  console.log("Controller init");
  
}

  @Get()
  getAllUsers() {
    console.log(this.store);
    return  this.store;
  }

}

