import request from "@/utils/request";

export function checkResourceName(data) {
    return request({
        url: '/resource/checkNameUnique',
        method: 'post',
        data: data
    })
}

export function getResource(params) {
    return request({
        url: '/resource/list',
        method: 'get',
        params: params
    })
}

export function addResource(data) {
    return request({
        url: '/resource',
        method: 'post',
        data: data
    })
}

export function editResource(params) {
    return request({
        url: `/resource`,
        method: 'put',
        data: params
    })
}

export function getResourceById(params) {
    return request({
        url: '/resource/' +params ,
        method: 'get',
        params: params
    })
}


export function delResource(data) {
    return request({
        url: `/resource/` + data,
        method: 'delete'
    })
}
