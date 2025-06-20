import request from '@/utils/request'


export function getObjectPage(params) {
    return request({
        url: '/quality-target/policy/list',
        method: 'get',
        params: params
    })
}

export function getObject(params) {
    return request({
        url: '/quality-target/policy/listAll',
        method: 'get',
        params: params
    })
}

export function getDept(params) {
    return request({
        url: '/system/dept/list',
        method: 'get',
        params: params
    })
}

export function addObjective(data) {
    return request({
        url: '/quality-target/policy/insert',
        method: 'post',
        data: data
    })
}

export function editObject(params) {
    return request({
        url: `/quality-target/policy/update`,
        method: 'post',
        data: params
    })
}

export function delObject(data) {
    return request({
        url: `/quality-target/policy/deleted?qualityId=${data}`,
        method: 'get'
    })
}


