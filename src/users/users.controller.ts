import {
  Body,
  Controller,
  Get,
  Headers,
  Param,
  Post,
  Query,
} from '@nestjs/common';

interface VideoParams {
  id: number;
  name: string;
}
interface QueryParams {
  age: number;
  name: string;
}

interface videoDTO {
  name: string;
  tag: string;
  date: Date;
}

@Controller('/users')
export class UsersController {
  @Get('/profile')
  getProfile() {
    return { name: 'vishal', age: 23, city: 'ahmedabad' };
  }
  @Get('/videos/:id/:name')
  // getVideos (@Param() param: Record<string, any>)
  getVideos(@Param() param: VideoParams) {
    console.log(param);
    console.log(param.name, param.id);
    return 'Success';
  }
  @Get('/videos')
  getVideosq(@Query() query: QueryParams) {
    console.log(query);
    console.log(query.name, query.age);
    return 'Success';
  }

  @Get('/videos/headers')
  getVideoHeader(@Headers() headers: Record<string, any>) {
    console.log(headers);
    console.log(headers.name, headers.id);
    return 'Success';
  }

  @Post('/videos')
  addVideo(@Body() requestdata: videoDTO) {
    console.log(requestdata);
    console.log(requestdata.name, requestdata.tag, requestdata.date);
    return { 'video added successfully': true };
  }

  
}
