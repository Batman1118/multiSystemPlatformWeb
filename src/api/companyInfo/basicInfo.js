import request from '@/utils/request'


export function getBasic(params) {
    return request({
        url: '/company/basic/list',
        method: 'get',
        params: params
    })
}

export function addBasic(data) {
    return request({
        url: '/company/basic/insert',
        method: 'post',
        data: data
    })
}

export function editBasic(params) {
    return request({
        url: `/company/basic/update`,
        method: 'post',
        data: params
    })
}

export function delBasic(data) {
    return request({
        url: `/company/basic/deleted?companyBasicId=${data}`,
        method: 'get'
    })
}

export function uploadInBasic(data) {
    return request({
        url: '/company/upload/basic',
        method: 'post',
        data: data
    })
}
export function uploadInOverview(data) {
    return request({
        url: '/company/upload/summary',
        method: 'post',
        data: data
    })
}

