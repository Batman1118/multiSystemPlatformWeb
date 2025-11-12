import request from "@/utils/request";

export function getSealApply(params) {
    return request({
        url: '/seal/apply/list',
        method: 'get',
        params: params
    })
}
export function reviewApply(data) {
    return request({
        url: '/seal/apply/approve',
        method: 'post',
        data: data
    })
}

export function addSealApply(data) {
    return request({
        url: '/seal/apply/insert',
        method: 'post',
        data: data
    })
}

export function editSealApply(params) {
    return request({
        url: `/seal/apply/update`,
        method: 'post',
        data: params
    })
}

export function delSealApply(data) {
    return request({
        url: `/seal/apply/deleted?applyId=${data}`,
        method: 'get'
    })
}
