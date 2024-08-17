/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ResponseResult_UserInfoVo_ } from '../models/ResponseResult_UserInfoVo_';
import type { UserLoginDto } from '../models/UserLoginDto';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class UserLoginService {
    /**
     * 账号密码登录接口
     * @param userLoginDto userLoginDto
     * @returns ResponseResult_UserInfoVo_ OK
     * @returns any Created
     * @throws ApiError
     */
    public static loginUsingPost(
        userLoginDto: UserLoginDto,
    ): CancelablePromise<ResponseResult_UserInfoVo_ | any> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/user/login',
            body: userLoginDto,
            errors: {
                401: `Unauthorized`,
                403: `Forbidden`,
                404: `Not Found`,
            },
        });
    }
}
