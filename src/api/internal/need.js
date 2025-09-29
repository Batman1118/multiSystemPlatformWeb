import request from "@/utils/request";

export function getInternal(params) {
    return request({
        url: '/quality/information/inside/list',
        method: 'get',
        params: params
    })
}


export function addInternal(data) {
    return request({
        url: '/quality/information/inside/insert',
        method: 'post',
        data: data
    })
}

export function editInternal(params) {
    return request({
        url: `/quality/information/inside/update`,
        method: 'post',
        data: params
    })
}

export function delInternal(data) {
    return request({
        url: `/quality/information/inside/deleted?insideId=${data}`,
        method: 'get'
    })
}

