import request from "@/utils/request";

export function getCustomer(params) {
    return request({
        url: '/market/inventory/list',
        method: 'get',
        params: params
    })
}
export function getCustomerAll(params) {
    return request({
        url: 'market/inventory/listAll',
        method: 'get',
        params: params
    })
}


export function addCustomer(data) {
    return request({
        url: '/market/inventory/insert',
        method: 'post',
        data: data
    })
}

export function editCustomer(params) {
    return request({
        url: `/market/inventory/update`,
        method: 'post',
        data: params
    })
}

export function delCustomer(data) {
    return request({
        url: `/market/inventory/deleted?customerId=${data}`,
        method: 'get'
    })
}
