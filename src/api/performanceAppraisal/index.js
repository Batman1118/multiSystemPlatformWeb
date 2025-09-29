import request from "@/utils/request";

export function getEvaluation(params) {
    return request({
        url: '/performance/evaluation/list',
        method: 'get',
        params: params
    })
}


export function addEvaluation(data) {
    return request({
        url: '/performance/evaluation/insert',
        method: 'post',
        data: data
    })
}

export function editEvaluation(params) {
    return request({
        url: `/performance/evaluation/update`,
        method: 'post',
        data: params
    })
}

export function delEvaluation(data) {
    return request({
        url: `/performance/evaluation/deleted?evaluationId=${data}`,
        method: 'get'
    })
}

