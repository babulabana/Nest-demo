import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { CreateUserDTO } from './dto';

let USERS: CreateUserDTO[] = [];

@Controller('/usersall')
export class UsersallController {
  @Post()
  addUser(@Body() createUserDto: CreateUserDTO) {
    USERS.push(createUserDto);
    console.log(USERS);
    return 'User added successfully';
  }

  @Get()
  getAllUsers() {
    console.log(USERS);
    return USERS;
  }

  @Get(':id')
  getUser(@Param('id') id: number) {
    console.log(USERS);
    return USERS.find((user) => user.id === +id);
  }

  
//   @Put(':id')
//   updateUser(@Param('id') id: number, @Body() updateUserDTO: CreateUserDTO) {
//     console.log(USERS);
//     const useridx =  USERS.findIndex((user) => +user.id == +id);

//     if(!useridx){
//         return "user not found";
//     }
//     USERS[useridx] = updateUserDTO;
//     return USERS[useridx];
//   }

@Put(':id')
updateUser(@Param('id') id: number, @Body() updateUserDTO: CreateUserDTO) {
  console.log(USERS);

  const useridx = USERS.findIndex((user) => +user.id === +id);

  if (useridx === -1) {
    return "User not found";
  }

  USERS[useridx] = { ...USERS[useridx], ...updateUserDTO }; // ✅ Merge old + new data
  return USERS[useridx];
}


  
  @Delete(':id')
  deleteUser(@Param('id') id: number) {
    console.log(USERS);
    USERS =  USERS.filter((user) => +user.id == +id);
    console.log(USERS);
     return 'user deleted successfully';
  }

}
