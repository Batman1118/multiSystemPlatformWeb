import request from '@/utils/request'


export function getPersonPage(params) {
    return request({
        url: '/internal/audit/person/list',
        method: 'get',
        params: params
    })
}


export function addPerson(data) {
    return request({
        url: '/internal/audit/person/insert',
        method: 'post',
        data: data
    })
}

export function editPerson(params) {
    return request({
        url: `/internal/audit/person/update`,
        method: 'post',
        data: params
    })
}

export function delPerson(data) {
    return request({
        url: `/internal/audit/person/deleted?personId=${data}`,
        method: 'get'
    })
}


