import request from '@/utils/request'

export function getStudent(param) {
    return request({
        url: '/student/list',
        method: 'get',
        params: param
    })
}
export function getStudentAll() {
    return request({
        url: '/student/list/checkAll',
        method: 'get',
    })
}

export function getStudentById(params) {
    return request({
        url: '/system/user/' +params ,
        method: 'get',
        params: params
    })
}

export function addStudent(data) {
    return request({
        url: '/student',
        method: 'post',
        data: data
    })
}

export function checkStuIdNo(data) {
    return request({
        url: '/student/checkIdNoUnique',
        method: 'post',
        data: data
    })
}

export function checkStuPhone(data) {
    return request({
        url: '/student/checkPhoneUnique',
        method: 'post',
        data: data
    })
}



export function editStudent(params) {
    return request({
        url: `/student`,
        method: 'put',
        data: params
    })
}

export function resetPwd(params) {
    return request({
        url: `/student/resetPwd`,
        method: 'put',
        data: params
    })
}

export function delStudent(userId) {
    return request({
        url: '/student/' + userId,
        method: 'delete'
    })
}


export function changeCompany(data) {
    return request({
        url: '/student/changeStudentCompany',
        method: 'post',
        data: data
    })
}


export function getStuTrainRecord(param) {
    return request({
        url: '/student/trainRecord',
        method: 'get',
        params: param
    })
}
