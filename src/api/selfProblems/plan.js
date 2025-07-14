import request from '@/utils/request'


export function getPlanPage(params) {
    return request({
        url: '/internal/audit/carry/list',
        method: 'get',
        params: params
    })
}


export function addPlan(data) {
    return request({
        url: '/internal/audit/carry/insert',
        method: 'post',
        data: data
    })
}

export function editPlan(params) {
    return request({
        url: `/internal/audit/carry/update`,
        method: 'post',
        data: params
    })
}

export function delPlan(data) {
    return request({
        url: `/internal/audit/carry/deleted?carryId=${data}`,
        method: 'get'
    })
}


