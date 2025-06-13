import request from '@/utils/request'


export function getPolicy(params) {
    return request({
        url: '/company/policy/list',
        method: 'get',
        params: params
    })
}

export function addPolicy(data) {
    return request({
        url: '/company/policy/insert',
        method: 'post',
        data: data
    })
}

export function editPolicy(params) {
    return request({
        url: `/company/policy/update`,
        method: 'post',
        data: params
    })
}

export function delPolicy(data) {
    return request({
        url: `/company/policy/deleted?qualityPolicyId=${data}`,
        method: 'get'
    })
}


