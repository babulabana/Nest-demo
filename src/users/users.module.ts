import { Inject, Injectable, Module, Scope } from '@nestjs/common';
import { UsersController } from './users.controller';
import { AlbumsController } from './albums.controller';
import { UsersallController } from './usersall.controller';
import { UserController } from './user.controller';
import { UsersStore } from './store/users.store';
import { UsersdController } from './usersd.controller';
import { Store } from './store/store';
import { config } from './store/config';
import { BehaviorSubject, ReplaySubject } from 'rxjs';
import { resolve } from 'path';
import { url } from 'inspector';

@Injectable()
class EnvConfig {
  envType: 'DEV' | 'STAGE' | 'PROD';
  constructor() {
    this.envType = 'DEV';
  }
}

// function createConnection(options) {
//   return new Promise((resolve)=>{
//     setTimeout(() => {
//       resolve({connection : ' postgres connection established'})
//     }, 3000);
//   })
// }

const IS_dev_mode = true;
@Module({
  imports: [],
  controllers: [
    UsersController,
    AlbumsController,
    UsersallController,
    UserController,
    UsersdController,
  ],

  // providers: [{provide: UsersStore, useClass:UsersStore}],
  // providers: [{provide: "STORE", useClass:UsersStore}], // USE @inject("store") in constuctor
  // providers: [UsersStore, {provide: Store, useExisting: UsersStore}], // use other class

  //value  provider
  /*providers:[{provide: 'database_name', useValue:'MOON_KNIGHT'},
        {provide: 'mail',useValue:['labana@gmail.com','vishal@gmail.com']},
        {provide: config , useValue:{type: 'dev',Node: '17'
        }
      }
      ]*/
  // factory provider
  /*providers: [
    {
      provide: 'EVENT_STORE',
      useFactory: (config:EnvConfig, limit: number=4) => {
       const eventBus$ = config.envType ==="DEV" ? new ReplaySubject(limit) : new BehaviorSubject(null);
       console.log(config, limit);
         return eventBus$;
      },
      inject:[EnvConfig, {token:'limit', optional:true  }],
    },
    EnvConfig,
    {provide:'limit',useValue:2}
  ],*/

  /*providers: [
    {
      provide: 'DATABASE_CONNECTION',
      useFactory: async (options) => {
        const connection = await createConnection(options);
        return connection;
      },

      inject: ['DB_OPTIONS'],
    },
    {provide:'DB_OPTIONS', useValue: { url:'', user:'', password:''}},
  ],*/

  // injection Scope  default, requiest, transient
  providers:[UsersStore],
})
export class UsersModule {}
