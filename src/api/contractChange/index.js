import request from "@/utils/request";

export function getContractReview(params) {
    return request({
        url: '/market/review/list',
        method: 'get',
        params: params
    })
}

export function addContractReview(data) {
    return request({
        url: '/market/review/insert',
        method: 'post',
        data: data
    })
}

export function editContractReview(params) {
    return request({
        url: `/market/review/update`,
        method: 'post',
        data: params
    })
}

export function delContractReview(data) {
    return request({
        url: `/market/review/deleted?reviewId=${data}`,
        method: 'get'
    })
}
