import request from '@/utils/request'


export function getSupplierPage(params) {
    return request({
        url: '/internal/audit/supplier/list',
        method: 'get',
        params: params
    })
}


export function addSupplier(data) {
    return request({
        url: '/internal/audit/supplier/insert',
        method: 'post',
        data: data
    })
}

export function editSupplier(params) {
    return request({
        url: `/internal/audit/supplier/update`,
        method: 'post',
        data: params
    })
}

export function delSupplier(data) {
    return request({
        url: `/internal/audit/supplier/deleted?supplierId=${data}`,
        method: 'get'
    })
}


