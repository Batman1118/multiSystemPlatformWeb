import request from '@/utils/request'

export function getQuestion(param) {
    return request({
        url: '/question/list',
        method: 'get',
        params: param
    })
}

export function addQuestion(data) {
    return request({
        url: '/question',
        method: 'post',
        data: data
    })
}

export function getQuestionById(params) {
    return request({
        url: '/question/' +params ,
        method: 'get',
        params: params
    })
}


export function editQuestion(params) {
    return request({
        url: `/question`,
        method: 'put',
        data: params
    })
}


export function delQuestion(userId) {
    return request({
        url: '/question/' + userId,
        method: 'delete'
    })
}

