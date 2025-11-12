import request from "@/utils/request";

export function getSealFlow(params) {
    return request({
        url: '/seal/flow/list',
        method: 'get',
        params: params
    })
}

export function addSealFlow(data) {
    return request({
        url: '/seal/flow/insert',
        method: 'post',
        data: data
    })
}

export function editSealFlow(params) {
    return request({
        url: `/seal/flow/update`,
        method: 'post',
        data: params
    })
}

export function delSealFlow(data) {
    return request({
        url: `/seal/flow/deleted?flowId=${data}`,
        method: 'get'
    })
}
