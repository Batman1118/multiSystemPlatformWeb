import request from "@/utils/request";

export function checkCourseName(data) {
    return request({
        url: '/course/checkNameUnique',
        method: 'post',
        data: data
    })
}

export function getCourse(params) {
    return request({
        url: '/course/list',
        method: 'get',
        params: params
    })
}

export function getApproveCourse(params) {
    return request({
        url: '/course/approvelist',
        method: 'get',
        params: params
    })
}


export function addCourse(data) {
    return request({
        url: '/course',
        method: 'post',
        data: data
    })
}

export function editCourse(params) {
    return request({
        url: `/course`,
        method: 'put',
        data: params
    })
}

export function getCourseById(params) {
    return request({
        url: '/course/' +params ,
        method: 'get',
        params: params
    })
}


export function delCourse(data) {
    return request({
        url: `/course/` + data,
        method: 'delete'
    })
}

export function doCourse(data) {
    return request({
        url: '/course/doApprove',
        method: 'post',
        data: data
    })
}

export function changeCourseStatus(params) {
    return request({
        url: '/course/changeStatus',
        method: 'put',
        data: params
    })
}
