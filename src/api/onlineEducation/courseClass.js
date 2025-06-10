import request from "@/utils/request";

export function getClassification(params) {
    return request({
        url: '/system/category/list',
        method: 'get',
        params: params
    })
}

export function addClassification(data) {
    return request({
        url: '/system/category',
        method: 'post',
        data: data
    })
}

export function editClassification(params) {
    return request({
        url: `/system/category`,
        method: 'put',
        data: params
    })
}



export function checkClassName(data) {
    return request({
        url: 'system/category/checkNameUnique',
        method: 'post',
        data: data
    })
}

export function delClassification(data) {
    return request({
        url: `/system/category/` + data,
        method: 'delete'
    })
}
