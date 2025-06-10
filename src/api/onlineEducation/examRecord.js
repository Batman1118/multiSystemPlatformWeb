import request from '@/utils/request'

export function getRecord(param) {
    return request({
        url: '/exam-record/list',
        method: 'get',
        params: param
    })
}

export function addRecord(data) {
    return request({
        url: '/exam-record',
        method: 'post',
        data: data
    })
}


export function editRecord(params) {
    return request({
        url: `/exam-record`,
        method: 'put',
        data: params
    })
}


export function delRecord(userId) {
    return request({
        url: '/exam-record/' + userId,
        method: 'delete'
    })
}

