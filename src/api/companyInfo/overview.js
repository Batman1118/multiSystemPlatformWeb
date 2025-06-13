import request from '@/utils/request'


export function getCom(params) {
    return request({
        url: '/company/summary/list',
        method: 'get',
        params: params
    })
}

export function addCom(data) {
    return request({
        url: '/company/summary/insert',
        method: 'post',
        data: data
    })
}

export function editCom(params) {
    return request({
        url: `/company/summary/update`,
        method: 'post',
        data: params
    })
}

export function delCom(data) {
    return request({
        url: `/company/summary/deleted?companySummaryId=${data}`,
        method: 'get'
    })
}


