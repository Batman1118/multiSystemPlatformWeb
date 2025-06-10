import request from '@/utils/request'

export function getQuestionBank(param) {
    return request({
        url: '/question-bank/list',
        method: 'get',
        params: param
    })
}

export function addQuestionBank(data) {
    return request({
        url: '/question-bank',
        method: 'post',
        data: data
    })
}


export function editQuestionBank(params) {
    return request({
        url: `/question-bank`,
        method: 'put',
        data: params
    })
}


export function delQuestionBank(userId) {
    return request({
        url: '/question-bank/' + userId,
        method: 'delete'
    })
}

export function checkQuestionBankName(data) {
    return request({
        url: '/question-bank/checkNameUnique',
        method: 'post',
        data: data
    })
}
