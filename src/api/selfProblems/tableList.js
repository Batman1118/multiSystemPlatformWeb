import request from '@/utils/request'


export function getEvaluatePage(params) {
    return request({
        url: '/internal/audit/evaluate/list',
        method: 'get',
        params: params
    })
}


export function addEvaluate(data) {
    return request({
        url: '/internal/audit/evaluate/insert',
        method: 'post',
        data: data
    })
}

export function editEvaluate(params) {
    return request({
        url: `/internal/audit/evaluate/update`,
        method: 'post',
        data: params
    })
}

export function delEvaluate(data) {
    return request({
        url: `/internal/audit/evaluate/deleted?evaluateId=${data}`,
        method: 'get'
    })
}


