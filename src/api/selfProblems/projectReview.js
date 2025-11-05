import request from '@/utils/request'


export function getReviewPage(params) {
    return request({
        url: '/quality-target/review/list',
        method: 'get',
        params: params
    })
}


export function addReview(data) {
    return request({
        url: '/quality-target/review/insert',
        method: 'post',
        data: data
    })
}

export function editReview(params) {
    return request({
        url: `/quality-target/review/update`,
        method: 'post',
        data: params
    })
}

export function delReview(data) {
    return request({
        url: `/quality-target/review/deleted?itemReviewId=${data}`,
        method: 'get'
    })
}

export function sendReview(data) {
    return request({
        url: `/quality-target/review/send?itemReviewId=${data}`,
        method: 'get'
    })
}
