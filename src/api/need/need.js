import request from "@/utils/request";

export function getNeedDiscren(params) {
    return request({
        url: '/composite/expect/discren/list',
        method: 'get',
        params: params
    })
}
export function getNeedDiscrenAll(params) {
    return request({
        url: '/composite/factor/discern/listAll',
        method: 'get',
        params: params
    })
}

export function addNeedDiscren(data) {
    return request({
        url: '/composite/expect/discren/insert',
        method: 'post',
        data: data
    })
}

export function editNeedDiscren(params) {
    return request({
        url: `/composite/expect/discren/update`,
        method: 'post',
        data: params
    })
}

export function delNeedDiscren(data) {
    return request({
        url: `/composite/expect/discren/deleted?expectDiscrenId=${data}`,
        method: 'get'
    })
}

//评价
export function getNeedEvaluate(params) {
    return request({
        url: '/composite/expect/evaluate/list',
        method: 'get',
        params: params
    })
}
export function getNeedEvaluateAll(params) {
    return request({
        url: '/composite/expect/discren/listAll',
        method: 'get',
        params: params
    })
}

export function addNeedEvaluate(data) {
    return request({
        url: '/composite/expect/evaluate/insert',
        method: 'post',
        data: data
    })
}

export function editNeedEvaluate(params) {
    return request({
        url: `/composite/expect/evaluate/update`,
        method: 'post',
        data: params
    })
}

export function delNeedEvaluate(data) {
    return request({
        url: `/composite/expect/evaluate/deleted?expectEvaluateId=${data}`,
        method: 'get'
    })
}
