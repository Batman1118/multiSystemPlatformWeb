import request from '@/utils/request'

export function getLawList(params) {
    return request({
        url: '/system/law/lawList',
        method: 'get',
        params: params
    })
}

export function addLaw(data) {
    return request({
        url: '/system/law/addLaw',
        method: 'post',
        data: data
    })
}

export function editLaw(params) {
    return request({
        url: `/system/law/editLaw`,
        method: 'put',
        data: params
    })
}

export function getLawDetail(params) {
    return request({
        url: '/system/law/getLawById',
        method: 'get',
        params: params
    })
}
export function delLaw(data) {
    return request({
        url: `/system/law/remove/` + data.id,
        method: 'delete'
    })
}
