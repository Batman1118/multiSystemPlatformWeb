import request from "@/utils/request";

export function getSales(params) {
    return request({
        url: '/market/sales/list',
        method: 'get',
        params: params
    })
}

export function addSales(data) {
    return request({
        url: '/market/sales/insert',
        method: 'post',
        data: data
    })
}

export function editSales(params) {
    return request({
        url: `/market/sales/update`,
        method: 'post',
        data: params
    })
}

export function delSales(data) {
    return request({
        url: `/market/sales/deleted?salesId=${data}`,
        method: 'get'
    })
}
