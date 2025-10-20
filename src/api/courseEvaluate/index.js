import request from "@/utils/request";

export function getCourseEvaluate(params) {
    return request({
        url: '/effectiven/list',
        method: 'get',
        params: params
    })
}

export function addCourseEvaluate(data) {
    return request({
        url: '/effectiven/insert',
        method: 'post',
        data: data
    })
}

export function editCourseEvaluate(params) {
    return request({
        url: `/effectiven/update`,
        method: 'post',
        data: params
    })
}

export function delCourseEvaluate(data) {
    return request({
        url: `/effectiven/deleted?effectivenId=${data}`,
        method: 'get'
    })
}
