import request from '@/utils/request'


export function getIndustryPage(params) {
    return request({
        url: '/system/industry/type/list',
        method: 'get',
        params: params
    })
}

export function getIndustry(params) {
    return request({
        url: '/system/industry/type/listAll',
        method: 'get',
        params: params
    })
}

export function addIndustry(data) {
    return request({
        url: '/system/industry/type/insert',
        method: 'post',
        data: data
    })
}

export function editIndustry(params) {
    return request({
        url: `/system/industry/type/update`,
        method: 'post',
        data: params
    })
}

export function delIndustry(data) {
    return request({
        url: `/system/industry/type/deleted?IndustryId=${data}`,
        method: 'get'
    })
}


