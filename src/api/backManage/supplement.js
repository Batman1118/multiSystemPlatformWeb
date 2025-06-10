import request from '@/utils/request'

export function getSupplementList(params) {
    return request({
        url: '/manage/project-supplement/list',
        method: 'get',
        params: params
    })
}

export function addSupplement(data) {
    return request({
        url: '/manage/project-supplement/add',
        method: 'post',
        data: data
    })
}

export function editSupplement(params) {
    return request({
        url: `/manage/project-supplement/edit`,
        method: 'put',
        data: params
    })
}

export function getSupplementDetail(params) {
    return request({
        url: '/manage/project-supplement/detail/' + params.projectId,
        method: 'get',
    })
}
export function delSupplement(data) {
    return request({
        url: `/manage/project-supplement/remove/` + data.id,
        method: 'delete'
    })
}

