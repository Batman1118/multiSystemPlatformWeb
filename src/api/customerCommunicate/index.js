import request from "@/utils/request";

export function getCustomerCommunicate(params) {
    return request({
        url: '/market/communication/list',
        method: 'get',
        params: params
    })
}

export function addCustomerCommunicate(data) {
    return request({
        url: '/market/communication/insert',
        method: 'post',
        data: data
    })
}

export function editCustomerCommunicate(params) {
    return request({
        url: `/market/communication/update`,
        method: 'post',
        data: params
    })
}

export function delCustomerCommunicate(data) {
    return request({
        url: `/market/communication/deleted?communId=${data}`,
        method: 'get'
    })
}
