import request from "@/utils/request";

export function getEnternal(params) {
    return request({
        url: '/quality/information/exterior/list',
        method: 'get',
        params: params
    })
}


export function addEnternal(data) {
    return request({
        url: '/quality/information/exterior/insert',
        method: 'post',
        data: data
    })
}

export function editEnternal(params) {
    return request({
        url: `/quality/information/exterior/update`,
        method: 'post',
        data: params
    })
}

export function delEnternal(data) {
    return request({
        url: `/quality/information/exterior/deleted?exteriorId=${data}`,
        method: 'get'
    })
}

