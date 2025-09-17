import request from "@/utils/request";

export function getCustomerNeed(params) {
    return request({
        url: '/market/record/list',
        method: 'get',
        params: params
    })
}

export function addCustomerNeed(data) {
    return request({
        url: '/market/record/insert',
        method: 'post',
        data: data
    })
}

export function editCustomerNeed(params) {
    return request({
        url: `/market/record/update`,
        method: 'post',
        data: params
    })
}

export function delCustomerNeed(data) {
    return request({
        url: `/market/record/deleted?recordId=${data}`,
        method: 'get'
    })
}
