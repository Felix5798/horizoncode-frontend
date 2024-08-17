/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ResponseResult_UserInfoVo_ } from '../models/ResponseResult_UserInfoVo_';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class UserInfoService {
    /**
     * getUserInfo
     * @returns ResponseResult_UserInfoVo_ OK
     * @throws ApiError
     */
    public static getUserInfoUsingGet(): CancelablePromise<ResponseResult_UserInfoVo_> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/user/info',
            errors: {
                401: `Unauthorized`,
                403: `Forbidden`,
                404: `Not Found`,
            },
        });
    }
}
