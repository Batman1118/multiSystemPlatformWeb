import request from '@/utils/request'


export function getCatalogue(params) {
    return request({
        url: '/quality-target/catalogue/list',
        method: 'get',
        params: params
    })
}


export function addCatalogue(data) {
    return request({
        url: '/quality-target/catalogue/insert',
        method: 'post',
        data: data
    })
}

export function editCatalogue(params) {
    return request({
        url: `/quality-target/catalogue/update`,
        method: 'post',
        data: params
    })
}

export function delCatalogue(data) {
    return request({
        url: `/quality-target/catalogue/deleted?catalogueId=${data}`,
        method: 'get'
    })
}


