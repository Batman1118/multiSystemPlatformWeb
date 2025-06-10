import request from '@/utils/request'

export function getCompany(params) {
    return request({
        url: '/system/company/list',
        method: 'get',
        params: params
    })
}

export function addCompany(data) {
    return request({
        url: '/system/company',
        method: 'post',
        data: data
    })
}

export function editCompany(params) {
    return request({
        url: `/system/company`,
        method: 'put',
        data: params
    })
}

export function delCompany(data) {
    return request({
        url: `system/company/` + data,
        method: 'delete'
    })
}

export function checkName(data) {
    return request({
        url: '/system/company/checkNameUnique',
        method: 'post',
        data: data
    })
}


export function distributeCompany(params) {
    return request({
        url: `system/company/assignPeriod`,
        method: 'post',
        data: params
    })
}
