import request from '@/utils/request'

export function getStandardTemp(params) {
    return request({
        url: '/template/standardizedTemplate/list',
        method: 'get',
        params: params
    })
}

export function saveStandardTemp(data) {
    return request({
        url: '/template/standardizedTemplate/insert',
        method: 'post',
        data: data
    })
}

export function updateStandardTemp(data) {
    return request({
        url: '/template/standardizedTemplate/update',
        method: 'post',
        data: data
    })
}

export function delStandardTemp(params) {
    return request({
        url: '/template/standardizedTemplate/deleted',
        method: 'get',
        params: params
    })
}

export function getStandardQuality(params) {
    return request({
        url: '/template/standardizedQuality/info',
        method: 'get',
        params: params
    })
}

export function addStandardQuality(data) {
    return request({
        url: '/template/standardizedQuality/insert',
        method: 'post',
        data: data
    })
}

export function delStandardQuality(params) {
    return request({
        url: '/template/standardizedQuality/deleted',
        method: 'get',
        params: params
    })
}

export function getStandardDetail(params) {
    return request({
        url: '/template/standardizedQuality/dataInfo',
        method: 'get',
        params: params
    })
}

//质量体系策划
export function getQualityTemplate(params) {
    return request({
        url: '/template/list',
        method: 'get',
        params: params
    })
}

export function getQualityTemplateById(params) {
    return request({
        url: '/template/listByid',
        method: 'get',
        params: params
    })
}

export function addQualityTemplate(data) {
    return request({
        url: '/template/insert',
        method: 'post',
        data: data
    })
}

export function editQualityTemplate(params) {
    return request({
        url: `/template/update`,
        method: 'post',
        data: params
    })
}

export function delQualityTemplate(data) {
    return request({
        url: `/template/deleted?planId=${data}`,
        method: 'get'
    })
}

export function getProductServiceList(params) {
    return request({
        url: '/system/productService/selectProductServiceList',
        method: 'get',
        params: params
    })
}

export function saveProductService(data) {
    return request({
        url: '/system/productService/saveProductService',
        method: 'post',
        data: data
    })
}

export function delProductService(params) {
    return request({
        url: '/system/productService/delProductService',
        method: 'get',
        params: params
    })
}

// 置顶
export function templateToTop(params) {
    return request({
        url: `/template/standardizedTemplate/top?id=${params}`,
        method: 'get',
    })
}


