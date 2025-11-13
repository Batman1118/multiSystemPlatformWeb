import request from '@/utils/request'

export function getUser(param) {
    return request({
        url: '/system/user/list',
        method: 'get',
        params: param
    })
}

export function getUserById(params) {
    return request({
        url: '/system/user/' +params ,
        method: 'get',
        params: params
    })
}

export function addUser(data) {
    return request({
        url: '/system/user',
        method: 'post',
        data: data
    })
}
export function editUser(params) {
    return request({
        url: `system/user`,
        method: 'put',
        data: params
    })
}

export function resetPwd(params) {
    return request({
        url: `/system/user/resetPwd`,
        method: 'put',
        data: params
    })
}

export function delUser(userId) {
    return request({
        url: '/system/user/' + userId,
        method: 'put'
    })
}

export function getEmployeeRecordList(param) {
    return request({
        url: '/system/employee-record/selectEmployeeRecordList',
        method: 'get',
        params: param
    })
}

export function updateEmployeeRecord(data) {
    return request({
        url: '/system/employee-record/saveEmployeeRecord',
        method: 'post',
        data: data
    })
}

export function getEmployeeRecords(param) {
    return request({
        url: '/system/employee-record/getEmployeeRecordList',
        method: 'get',
        params: param
    })
}
