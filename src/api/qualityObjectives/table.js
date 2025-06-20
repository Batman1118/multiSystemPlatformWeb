import request from '@/utils/request'


export function getTable(params) {
    return request({
        url: '/quality-target/decompose/list',
        method: 'get',
        params: params
    })
}
export function getTargetById(params) {
    return request({
        url: '/quality-target/target/list',
        method: 'get',
        params: params
    })
}


export function addTable(data) {
    return request({
        url: '/quality-target/decompose/insert',
        method: 'post',
        data: data
    })
}

export function editTable(params) {
    return request({
        url: `/quality-target/decompose/update`,
        method: 'post',
        data: params
    })
}

export function delTable(data) {
    return request({
        url: `/quality-target/decompose/deleted?qualityDecomposeId=${data}`,
        method: 'get'
    })
}


