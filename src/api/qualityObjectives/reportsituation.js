import request from '@/utils/request'


export function getReport(params) {
    return request({
        url: '/quality-target/accomplish/list',
        method: 'get',
        params: params
    })
}



export function addReport(data) {
    return request({
        url: '/quality-target/accomplish/insert',
        method: 'post',
        data: data
    })
}

export function editReport(params) {
    return request({
        url: `/quality-target/accomplish/update`,
        method: 'post',
        data: params
    })
}

export function delReport(data) {
    return request({
        url: `/quality-target/accomplish/deleted?qualityAccomplishId=${data}`,
        method: 'get'
    })
}


