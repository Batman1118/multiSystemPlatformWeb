import request from "@/utils/request";

export function getDecree(params) {
    return request({
        url: '/proclaim/list',
        method: 'get',
        params: params
    })
}

export function addDecree(data) {
    return request({
        url: '/proclaim/policy/insert',
        method: 'post',
        data: data
    })
}

export function editDecree(params) {
    return request({
        url: `/proclaim/policy/update`,
        method: 'post',
        data: params
    })
}

export function delDecree(data) {
    return request({
        url: `/proclaim/policy/deleted?proclaimId=${data}`,
        method: 'get'
    })
}
