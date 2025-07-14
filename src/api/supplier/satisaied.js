import request from '@/utils/request'


export function getSatisfiedPage(params) {
    return request({
        url: '/internal/audit/customer/list',
        method: 'get',
        params: params
    })
}


export function addSatisfied(data) {
    return request({
        url: '/internal/audit/customer/insert',
        method: 'post',
        data: data
    })
}

export function editSatisfied(params) {
    return request({
        url: `/internal/audit/customer/update`,
        method: 'post',
        data: params
    })
}

export function delSatisfied(data) {
    return request({
        url: `/internal/audit/customer/deleted?customerId=${data}`,
        method: 'get'
    })
}


