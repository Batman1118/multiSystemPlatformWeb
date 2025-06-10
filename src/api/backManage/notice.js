import request from '@/utils/request'

export function getNoticeList(params) {
    return request({
        url: '/system/notice/noticeList',
        method: 'get',
        params: params

    })
}

export function addNotice(data) {
    return request({
        url: '/system/notice/addNotice',
        method: 'post',
        data: data
    })
}

export function getNoticeDetail(params) {
    return request({
        url: '/system/notice/getNoticeById',
        method: 'get',
        params: params
    })
}

export function editNotice(params) {
    return request({
        url: `/system/notice/editNotice`,
        method: 'put',
        data: params
    })
}

export function delNotice(data) {
    return request({
        url: `/system/notice/remove/` + data.id,
        method: 'delete'
    })
}

export function upload(data) {
    return request({
        url: '/system/common/uploadFile',
        method: 'post',
        data
    })
}

