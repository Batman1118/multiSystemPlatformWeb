import request from '@/utils/request'

export function getStandardTemp(params) {
    return request({
        url: '/template/standardizedTemplate/list',
        method: 'get',
        params: params
    })
}

export function saveStandardTemp(data) {
    return request({
        url: '/template/standardizedTemplate/insert',
        method: 'post',
        data: data
    })
}

export function updateStandardTemp(data) {
    return request({
        url: '/template/standardizedTemplate/update',
        method: 'post',
        data: data
    })
}

export function delStandardTemp(params) {
    return request({
        url: '/template/standardizedTemplate/deleted',
        method: 'get',
        params: params
    })
}

export function getStandardQuality(params) {
    return request({
        url: '/template/standardizedQuality/info',
        method: 'get',
        params: params
    })
}

export function addStandardQuality(data) {
    return request({
        url: '/template/standardizedQuality/insert',
        method: 'post',
        data: data
    })
}

export function delStandardQuality(params) {
    return request({
        url: '/template/standardizedQuality/deleted',
        method: 'get',
        params: params
    })
}

export function getStandardDetail(params) {
    return request({
        url: '/template/standardizedQuality/dataInfo',
        method: 'get',
        params: params
    })
}