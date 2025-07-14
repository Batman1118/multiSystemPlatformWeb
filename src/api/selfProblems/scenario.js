import request from '@/utils/request'


export function getScenarioPage(params) {
    return request({
        url: '/internal/audit/plan/list',
        method: 'get',
        params: params
    })
}


export function addScenario(data) {
    return request({
        url: '/internal/audit/plan/insert',
        method: 'post',
        data: data
    })
}

export function editScenario(params) {
    return request({
        url: `/internal/audit/plan/update`,
        method: 'post',
        data: params
    })
}

export function delScenario(data) {
    return request({
        url: `/internal/audit/plan/deleted?planId=${data}`,
        method: 'get'
    })
}


