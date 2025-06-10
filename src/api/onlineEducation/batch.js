import request from '@/utils/request'

export function getBatch(param) {
    return request({
        url: '/course-phase/list',
        method: 'get',
        params: param
    })
}

export function addBatch(data) {
    return request({
        url: '/course-phase',
        method: 'post',
        data: data
    })
}


export function editBatch(params) {
    return request({
        url: `/course-phase`,
        method: 'put',
        data: params
    })
}


export function delBatch(userId) {
    return request({
        url: '/course-phase/' + userId,
        method: 'delete'
    })
}

export function checkBatchName(data) {
    return request({
        url: '/course-phase/checkNameUnique',
        method: 'post',
        data: data
    })
}

//批次与学员关系
  //批次下的学员列表(分页)
export function getBatchStudent(param) {
    return request({
        url: '/phase-student/list',
        method: 'get',
        params: param
    })
}
  // 校验学员是否已存在
export function checkStudentUnique(data) {
    return request({
        url: '/phase-student/checkStudentUnique',
        method: 'post',
        data: data
    })
}
// 批量新增学员
export function batchAddStudent(data) {
    return request({
        url: '/phase-student/batchAdd',
        method: 'post',
        data: data
    })
}
// 批量删除学员
export function batchDelStudent(data) {
    return request({
        url: '/phase-student/batchDelete',
        method: 'delete',
        data: data
    })
}

// 批量删除学员
export function delBatchStu(userId) {
    return request({
        url: '/phase-student/' + userId,
        method: 'delete'
    })
}

//企业课时变更记录列表(分页)
export function getCompanyPeriod(param) {
    return request({
        url: '/company-period/list',
        method: 'get',
        params: param
    })
}
