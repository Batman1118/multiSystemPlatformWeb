import request from '@/utils/request'


export function getSupplierPage(params) {
    return request({
        url: '/supplier/list',
        method: 'get',
        params: params
    })
}


export function addSupplier(data) {
    return request({
        url: '/supplier/insert',
        method: 'post',
        data: data
    })
}

export function editSupplier(params) {
    return request({
        url: `/supplier/update`,
        method: 'post',
        data: params
    })
}

export function delSupplierById(data) {
    return request({
        url: `/supplier/deleted?supplierId=${data}`,
        method: 'get'
    })
}

//业绩评定表
export function getPerformance(params) {
    return request({
        url: '/supplier/performance/list',
        method: 'get',
        params: params
    })
}


export function editPerformance(params) {
    return request({
        url: `/supplier/performance/update`,
        method: 'post',
        data: params
    })
}

//质量保证表
export function getQuality(params) {
    return request({
        url: '/supplier/quality/list',
        method: 'get',
        params: params
    })
}


export function editQuality(params) {
    return request({
        url: `/supplier/quality/update`,
        method: 'post',
        data: params
    })
}

//证书
export function getSupplierCert(params) {
    return request({
        url: '/supplier/certifity/list',
        method: 'get',
        params: params
    })
}


export function addSupplierCert(data) {
    return request({
        url: '/supplier/certifity/insert',
        method: 'post',
        data: data
    })
}

export function editSupplierCert(params) {
    return request({
        url: `/supplier/certifity/update`,
        method: 'post',
        data: params
    })
}

export function delSupplierCert(data) {
    return request({
        url: `/supplier/certifity/deleted?certifityId=${data}`,
        method: 'get'
    })
}

