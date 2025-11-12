import request from "@/utils/request";

export function getSealType(params) {
    return request({
        url: '/seal/type/list',
        method: 'get',
        params: params
    })
}

export function addSealType(data) {
    return request({
        url: '/seal/type/insert',
        method: 'post',
        data: data
    })
}

export function editSealType(params) {
    return request({
        url: `/seal/type/update`,
        method: 'post',
        data: params
    })
}

export function delSealType(data) {
    return request({
        url: `/seal/type/deleted?sealTypeId=${data}`,
        method: 'get'
    })
}
