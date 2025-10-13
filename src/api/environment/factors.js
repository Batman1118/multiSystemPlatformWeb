import request from '@/utils/request'


export function getDiscern(params) {
    return request({
        url: '/composite/factor/discern/list',
        method: 'get',
        params: params
    })
}
export function getDiscernAll(params) {
    return request({
        url: '/composite/factor/discern/listAll',
        method: 'get',
        params: params
    })
}

export function addDiscern(data) {
    return request({
        url: '/composite/factor/discern/insert',
        method: 'post',
        data: data
    })
}

export function editDiscern(params) {
    return request({
        url: `/composite/factor/discern/update`,
        method: 'post',
        data: params
    })
}

export function delDiscern(data) {
    return request({
        url: `/composite/factor/discern/deleted?factorDiscrenId=${data}`,
        method: 'get'
    })
}

//控制
export function getControl(params) {
    return request({
        url: '/composite/factor/control/list',
        method: 'get',
        params: params
    })
}

export function addControl(data) {
    return request({
        url: '/composite/factor/control/insert',
        method: 'post',
        data: data
    })
}

export function editControl(params) {
    return request({
        url: `/composite/factor/control/update`,
        method: 'post',
        data: params
    })
}

export function delControl(data,dataD) {
    return request({
        url: `/composite/factor/control/deleted?factorControlId=${data}&factorDiscrenId=${dataD}`,
        method: 'get'
    })
}
